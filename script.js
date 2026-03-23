// 1. Initialize Animations
AOS.init({ duration: 1000, once: true });

// 2. Database Configuration (Renamed to 'supabaseClient')
const supabaseUrl = 'https://hvyfubrydjktcakttmgo.supabase.co';
const supabaseKey = 'sb_publishable_RKNAIW9hMe2nffSFUtGdGQ_Jmm2vshX';

// Use 'supabaseClient' here to avoid the "Already Declared" error
const supabaseClient = supabase.createClient(supabaseUrl, supabaseKey);

// 3. Form Logic
const orderForm = document.getElementById('orderForm');
const statusMsg = document.getElementById('statusMsg');
const submitBtn = document.getElementById('submitBtn');

orderForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    submitBtn.innerText = "Processing...";
    submitBtn.disabled = true;

    // We use 'supabaseClient' here too
    const { error } = await supabaseClient
        .from('inquiries')
        .insert([{ 
            name: document.getElementById('custName').value, 
            email: document.getElementById('custEmail').value, 
            message: document.getElementById('message').value 
        }]);

    submitBtn.disabled = false;
    submitBtn.innerText = "Submit Secure Inquiry";

    if (error) {
        statusMsg.style.color = "#ff4d4d";
        statusMsg.innerText = "Error: " + error.message;
        console.error(error);
    } else {
        statusMsg.style.color = "#d4af37";
        statusMsg.innerText = "Success! The Chef has received your request.";
        orderForm.reset();
    }
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 80) {
        nav.style.background = 'rgba(0, 0, 0, 1)';
        nav.style.padding = '10px 8%';
    } else {
        nav.style.background = 'rgba(15, 15, 15, 0.98)';
        nav.style.padding = '20px 8%';
    }
});