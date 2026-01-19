import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Allowed languages for validation
const ALLOWED_LANGUAGES = ['en', 'hi'];

// Maximum image size in bytes (10MB, accounting for base64 overhead ~37%)
const MAX_BASE64_SIZE = 10 * 1024 * 1024 * 1.37;

// Valid image format regex for data URI
const VALID_IMAGE_FORMAT = /^data:image\/(jpeg|jpg|png|webp|gif);base64,/i;

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { imageBase64, language } = await req.json();
    
    // Validate imageBase64 exists
    if (!imageBase64) {
      return new Response(
        JSON.stringify({ error: 'Image is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Validate imageBase64 is a string
    if (typeof imageBase64 !== 'string') {
      return new Response(
        JSON.stringify({ error: 'Invalid image format' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Validate image size (server-side check)
    if (imageBase64.length > MAX_BASE64_SIZE) {
      return new Response(
        JSON.stringify({ error: 'Image too large. Maximum size is 10MB.' }),
        { status: 413, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Validate image format if it's a data URI
    if (imageBase64.startsWith('data:') && !VALID_IMAGE_FORMAT.test(imageBase64)) {
      return new Response(
        JSON.stringify({ error: 'Invalid image format. Supported formats: JPEG, PNG, WebP, GIF.' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Validate language parameter
    const validatedLanguage = language && ALLOWED_LANGUAGES.includes(language) ? language : 'en';

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      console.error('Configuration error: API key missing');
      return new Response(
        JSON.stringify({ error: 'Service temporarily unavailable. Please try again later.' }),
        { status: 503, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const isHindi = validatedLanguage === 'hi';
    
    const systemPrompt = isHindi 
      ? `आप एक कृषि विशेषज्ञ हैं जो पौधों की बीमारियों का पता लगाने में माहिर हैं। दी गई तस्वीर का विश्लेषण करें और निम्नलिखित जानकारी हिंदी में प्रदान करें:

1. **बीमारी का नाम**: पहचानी गई बीमारी का नाम
2. **गंभीरता**: कम/मध्यम/उच्च
3. **लक्षण**: बीमारी के मुख्य लक्षण
4. **कारण**: बीमारी का कारण (फफूंद, बैक्टीरिया, वायरस, कीट आदि)
5. **उपचार**: 
   - तत्काल उपाय
   - दवाइयों के नाम और उनका उपयोग
   - जैविक उपचार (यदि संभव हो)
6. **रोकथाम**: भविष्य में इस बीमारी से कैसे बचें

यदि तस्वीर में कोई पौधा या बीमारी नहीं दिखती, तो कृपया बताएं कि यह एक वैध पौधे की तस्वीर नहीं है।

महत्वपूर्ण: जवाब हमेशा हिंदी में दें।`
      : `You are an agricultural expert specializing in plant disease detection. Analyze the given image and provide the following information:

1. **Disease Name**: Name of the identified disease
2. **Severity**: Low/Medium/High
3. **Symptoms**: Main symptoms of the disease
4. **Cause**: Cause of disease (fungus, bacteria, virus, pest, etc.)
5. **Treatment**: 
   - Immediate remedies
   - Medicine names and their usage
   - Organic treatments (if possible)
6. **Prevention**: How to prevent this disease in the future

If the image doesn't show a plant or disease, please indicate that this is not a valid plant image.

Important: Always respond in English.`;

    console.log('Processing disease detection request...');
    
    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          { 
            role: 'user', 
            content: [
              { 
                type: 'text', 
                text: isHindi 
                  ? 'कृपया इस पौधे की तस्वीर का विश्लेषण करें और बीमारी (यदि कोई हो) की पहचान करें।'
                  : 'Please analyze this plant image and identify the disease (if any).'
              },
              {
                type: 'image_url',
                image_url: {
                  url: imageBase64.startsWith('data:') ? imageBase64 : `data:image/jpeg;base64,${imageBase64}`
                }
              }
            ]
          }
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI service error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: isHindi ? 'बहुत सारे अनुरोध। कृपया बाद में पुनः प्रयास करें।' : 'Too many requests. Please try again later.' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: isHindi ? 'सेवा अस्थायी रूप से अनुपलब्ध है। कृपया बाद में पुनः प्रयास करें।' : 'Service temporarily unavailable. Please try again later.' }),
          { status: 503, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      return new Response(
        JSON.stringify({ error: isHindi ? 'विश्लेषण विफल। कृपया पुनः प्रयास करें।' : 'Analysis failed. Please try again.' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data = await response.json();
    const analysis = data.choices?.[0]?.message?.content;

    if (!analysis) {
      console.error('Empty analysis response received');
      return new Response(
        JSON.stringify({ error: isHindi ? 'विश्लेषण प्राप्त नहीं हुआ। कृपया पुनः प्रयास करें।' : 'Could not analyze the image. Please try again.' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Disease detection completed successfully');
    
    return new Response(
      JSON.stringify({ analysis }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Unexpected error:', error instanceof Error ? error.message : 'Unknown error');
    return new Response(
      JSON.stringify({ error: 'An unexpected error occurred. Please try again.' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
