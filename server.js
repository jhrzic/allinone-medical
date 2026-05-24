const express = require('express');
const path = require('path');
const nodemailer = require('nodemailer');
const app = express();
const PORT = process.env.PORT || 3000;

const MAIL_USER = 'njbyl44emmto3dam@ethereal.email';
const MAIL_PASS = 'fd8fAd2NhUvczxdzrW';
const MAIL_TO = process.env.MAIL_TO || MAIL_USER;

// TEMPORARY TESTING TRANSPORTER (Bypasses Google Security Block)
const mailTransporter = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    auth: {
        user: MAIL_USER,
        pass: MAIL_PASS
    }
});

// 1. GLOBAL MIDDLEWARE & ENGINE CONFIGS (Must be at the top)
app.use(express.urlencoded({ extended: true }));
app.use(express.json()); // Essential support for parsing incoming json text objects

app.engine('html', require('ejs').renderFile);
app.set('view engine', 'html');
app.set('views', path.join(__dirname, 'views'));

// 2. EXPLICIT FIXED ROUTES (Must sit ABOVE wildcards)
app.get('/', (req, res) => res.render('index', { activeNav: 'home' }));
app.get('/services', (req, res) => res.render('services', { activeNav: 'home' }));
app.get('/faqs', (req, res) => res.render('faqs', { activeNav: 'resources' }));
app.get('/hospital-equipment', (req, res) => res.render('hospital-equipment', { activeNav: 'hospital-equip' }));
app.get('/hospital-discharge-support', (req, res) => res.render('hospital-discharge-support', { activeNav: 'discharge' }));

app.get('/contact', (req, res) => res.render('contact', { activeNav: 'contact' }));
app.get('/privacy-policy', (req, res) => res.render('privacy-policy', { activeNav: '' }));
app.get('/terms-of-service', (req, res) => res.render('terms-of-service', { activeNav: '' }));

app.get('/portable-oxygen-rentals', (req, res) => res.render('portable-oxygen-rentals', { activeNav: 'portable' }));
app.get('/travel-cruise-oxygen', (req, res) => res.render('travel-cruise-oxygen', { activeNav: 'travel' }));
app.get('/resources', (req, res) => res.render('resources', { activeNav: 'resources' }));
app.get('/about', (req, res) => res.render('about', { activeNav: 'about' }));
app.get('/flights', (req, res) => res.render('flights', { activeNav: 'travel' }));
app.get('/oxygen-travel', (req, res) => res.render('oxygen-travel', { activeNav: 'travel' }));
app.get('/service-areas', (req, res) => res.render('service-areas', { activeNav: 'areas' }));

app.get('/resources/:slug', (req, res) => {
    res.render(`blog-${req.params.slug}`, {}, (err, html) => {
        if (err) res.redirect('/resources');
        else res.send(html);
    });
});

// 3. HARD CODED REDIRECTS OR SPECIFIC MAPS
app.get('/equipment', (req, res) => res.redirect(301, '/hospital-equipment'));
app.get('/hospital-discharge', (req, res) => res.redirect(301, '/hospital-discharge-support'));
app.get('/mobility-equipment', (req, res) => res.render('mobility-equipment', { activeNav: 'mobility' }));
app.get('/cpap-bipap', (req, res) => res.render('cpap-bipap', { activeNav: 'cpap' }));

// Local SEO dedicated pages
app.get('/portable-oxygen-rental-miami', (req, res) => res.render('local/portable-oxygen-rental-miami', { activeNav: 'portable' }));
app.get('/medical-equipment-rental-broward', (req, res) => res.render('local/medical-equipment-rental-broward', { activeNav: 'hospital-equip' }));
app.get('/hospital-bed-rental-hialeah', (req, res) => res.render('local/hospital-bed-rental-hialeah', { activeNav: 'hospital-equip' }));
app.get('/cruise-oxygen-rental-miami', (req, res) => res.render('local/cruise-oxygen-rental-miami', { activeNav: 'travel' }));
app.get('/oxygen-concentrator-rental-palm-beach', (req, res) => res.render('local/oxygen-concentrator-rental-palm-beach', { activeNav: 'portable' }));


// 4. THE POST INTAKE ROUTE MACHINE
app.post('/api/request-intake', (req, res) => {
    // Extract parameters with structural fallbacks
    const plannerName = req.body.plannerName || "Unknown Submitter";
    const patientPhone = req.body.patientPhone || "No Callback Phone Provided";
    const insuranceNotes = req.body.insuranceNotes || "No Timeline Notes Provided";

    // Immediate terminal console reporting
    console.log('\n====================================');
    console.log('🚀 SYSTEM OUT: INTAKE REQUEST HIT');
    console.log(`👤 COORDINATOR : ${plannerName}`);
    console.log(`📞 CALLBACK    : ${patientPhone}`);
    console.log(`📝 PARAMETERS  : ${insuranceNotes}`);
    console.log('====================================\n');

    const emailPayload = {
        from: `"Fleet Intake Machine" <${MAIL_USER}>`,
        to: MAIL_TO,
        subject: `🚨 Urgent Intake Referral: ${plannerName}`,
        html: `
            <div style="font-family: sans-serif; padding: 24px; color: #0c2340; background-color: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0; max-width: 600px;">
                <h2 style="font-size: 1.25rem; font-weight: 900; text-transform: uppercase; border-b: 2px solid #e2e8f0; padding-bottom: 12px; margin-top: 0;">New Fleet Request Parameters</h2>
                <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
                    <tr>
                        <td style="padding: 8px 0; font-size: 0.75rem; font-weight: bold; text-transform: uppercase; color: #64748b; width: 140px;">Coordinator:</td>
                        <td style="padding: 8px 0; font-size: 0.85rem; font-weight: bold; color: #0c2340;">${plannerName}</td>
                    </tr>
                    <tr>
                        <td style="padding: 8px 0; font-size: 0.75rem; font-weight: bold; text-transform: uppercase; color: #64748b;">Callback Phone:</td>
                        <td style="padding: 8px 0; font-size: 0.85rem; font-weight: bold; color: #2563eb;"><a href="tel:${patientPhone}" style="color: #2563eb; text-decoration: none;">${patientPhone}</a></td>
                    </tr>
                </table>
                <div style="margin-top: 20px; padding: 16px; background-color: #ffffff; border-radius: 8px; border: 1px solid #e2e8f0;">
                    <div style="font-size: 0.75rem; font-weight: bold; text-transform: uppercase; color: #64748b; margin-bottom: 6px;">Staging & Timeline Parameters:</div>
                    <p style="font-size: 0.85rem; line-height: 1.5; color: #334155; margin: 0; white-space: pre-wrap;">${insuranceNotes}</p>
                </div>
                <div style="margin-top: 24px; font-size: 0.7rem; color: #94a3b8; text-align: center;">
                    System Node Log Matrix • Generated Live from All In One Medical
                </div>
            </div>
        `
    };

    mailTransporter.sendMail(emailPayload, (error, info) => {
        if (error) {
            console.log(`❌ Notification Engine Error: ${error.message}`);
        } else {
            console.log(`✉️ Email notification successfully pushed to dispatch desk: ${info.response}`);
            console.log(`🔗 Preview in Ethereal: ${nodemailer.getTestMessageUrl(info)}`);
        }
    });

    res.send(`
        <div style="font-family: sans-serif; text-align: center; padding: 100px 20px; color: #0c2340; background: #f8fafc; min-height: 100vh;">
            <div style="font-size: 3rem; margin-bottom: 20px;">✅</div>
            <h1 style="font-size: 2rem; font-weight: 900; margin-bottom: 10px; text-transform: uppercase; letter-spacing: -0.5px;">Referral Staged</h1>
            <p style="color: #64748b; font-size: 0.9rem; margin: 0 auto 30px; max-width: 450px; line-height: 1.6;">
                Thank you, <strong>${plannerName}</strong>. Your logistics request parameter tracking log has been cached successfully. Our regional response dispatch desk will review current fleet allocations for your timeline request.
            </p>
            <a href="/services" style="background: #2563eb; color: white; padding: 14px 28px; border-radius: 10px; text-decoration: none; font-size: 0.8rem; font-weight: bold; text-transform: uppercase; letter-spacing: 0.5px; display: inline-block; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">Return to Catalog</a>
        </div>
    `);
});

// 5. DYNAMIC LOCAL SEO WILDCARD ROUTE (Must sit BELOW explicit pages)
app.get('/:slug', (req, res, next) => {
    const slugMap = {
        'portable-oxygen-rental-miami': { cityName: 'Miami', serviceName: 'Portable Oxygen Concentrator Rentals', activeNav: 'portable' },
        'oxygen-concentrator-rental-palm-beach': { cityName: 'Palm Beach', serviceName: 'Oxygen Concentrator Rentals', activeNav: 'portable' },
        'travel-oxygen-fort-lauderdale': { cityName: 'Fort Lauderdale', serviceName: 'Travel Oxygen Systems', activeNav: 'travel' },

        // === ACCELERATED ACUTE HOSPITAL DISCHARGE NODES ===
        'medical-equipment-rental-broward': { cityName: 'Broward County', serviceName: 'Home Medical Equipment Rentals', activeNav: 'hospital-equip' },
        'hospital-bed-rental-hialeah': { cityName: 'Hialeah', serviceName: 'Hospital Bed Rentals', activeNav: 'hospital-equip' },
        'full-electric-hospital-bed-boca-raton': { cityName: 'Boca Raton', serviceName: 'Full-Electric Hospital Beds', activeNav: 'hospital-equip' },
        'bariatric-medical-equipment-hollywood': { cityName: 'Hollywood FL', serviceName: 'Heavy-Duty Bariatric Equipment', activeNav: 'hospital-equip' },

        // === MARITIME, AIRPORT, & TOURISM TRANSIT HUBS ===
        'cruise-oxygen-rental-miami': { cityName: 'PortMiami Cruise Terminal', serviceName: 'Cruise Ship Oxygen Support', activeNav: 'travel' },
        'cruise-mobility-scooter-everglades': { cityName: 'Port Everglades', serviceName: 'Cruise Ship Mobility Scooter Staging', activeNav: 'travel' },
        'airport-oxygen-delivery-mia': { cityName: 'Miami International Airport (MIA)', serviceName: 'Terminal Oxygen Hand-Off', activeNav: 'travel' },
        'airport-oxygen-delivery-fll': { cityName: 'Fort Lauderdale-Hollywood Airport (FLL)', serviceName: 'Rapid Airport Terminal Dispatch', activeNav: 'travel' }
    };

    const targetSEO = slugMap[req.params.slug];

    if (targetSEO) {
        res.render('local-seo', {
            cityName: targetSEO.cityName,
            serviceName: targetSEO.serviceName,
            activeNav: targetSEO.activeNav,
            pageTitle: `Premium ${targetSEO.serviceName} in ${targetSEO.cityName} | All In One Medical Group`,
            metaDescription: `Local ${targetSEO.serviceName.toLowerCase()} support in ${targetSEO.cityName}. Request equipment or call for availability and delivery coordination.`
        });
    } else {
        next(); // Sends unresolved paths (like /cpap-bipap) down to the 404 block!
    }
});

// 6. UNIVERSAL CATCH-ALL 404 FALLBACK (Must be the ABSOLUTE LAST block in the file)
app.use((req, res) => {
    res.status(404).send(`
        <div style="font-family: sans-serif; text-align: center; padding: 100px 20px; color: #0c2340;">
            <h1 style="font-size: 4rem; font-weight: 900; margin-bottom: 10px;">404</h1>
            <h2 style="text-transform: uppercase; font-size: 1.2rem; color: #64748b;">Route Not Found</h2>
            <p style="color: #94a3b8; font-size: 0.85rem; margin: 20px auto 30px; max-width: 400px;">
                The requested URL path <strong>"${req.originalUrl}"</strong> does not exist.
            </p>
            <a href="/services" style="background: #2563eb; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-size: 0.8rem; font-weight: bold;">Return to Services</a>
        </div>
    `);
});

// Start listening locally; export for Vercel serverless
if (require.main === module) {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
