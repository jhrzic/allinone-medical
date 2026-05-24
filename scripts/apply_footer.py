#!/usr/bin/env python3
import re
from pathlib import Path

VIEWS = Path("/Users/hrzic/Desktop/allinone-medical/views")
T = lambda s: "<" + s  # tag helper: T("div") -> "<div"

def build_footer(year="2026"):
    o, c = T("div"), "</" + "div>"
    lines = [
        '    <footer class="bg-[#0c2340] text-slate-400 text-xs font-medium border-t border-slate-900 pt-16 pb-28 lg:pb-16 mt-20">',
        f'        {o} class="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-slate-800 pb-12">',
        "            ",
        f'            {o} class="space-y-4">',
        f'                {o} class="text-white text-lg font-black tracking-tighter leading-none">ALL IN ONE <span class="text-xs block font-bold text-slate-400 tracking-normal mt-0.5">MEDICAL GROUP LLC</span>{c}',
        '                <p class="leading-relaxed text-slate-400 normal-case">Premium portable oxygen fleets and acute post-hospital deployment logistics across South Florida hubs.</p>',
        f"            {c}",
        "",
        f'            {o} class="space-y-3">',
        '                <h4 class="text-white font-bold uppercase tracking-wider text-[11px]">Fleet Portfolios</h4>',
        '                <ul class="space-y-2">',
        '                    <li><a href="/portable-oxygen-rentals" class="hover:text-white transition">Portable Oxygen Rentals</a></li>',
        '                    <li><a href="/travel-cruise-oxygen" class="hover:text-white transition">Travel & Cruise Support</a></li>',
        '                    <li><a href="/hospital-equipment" class="hover:text-white transition">Home Care Equipment</a></li>',
        "                </ul>",
        f"            {c}",
        "",
        f'            {o} class="space-y-3">',
        '                <h4 class="text-white font-bold uppercase tracking-wider text-[11px]">Logistics Desks</h4>',
        '                <ul class="space-y-2">',
        '                    <li><a href="/hospital-discharge-support" class="hover:text-white transition">Discharge Support Desk</a></li>',
        '                    <li><a href="/flights" class="hover:text-white transition">FAA Flight Compliance</a></li>',
        '                    <li><a href="/faqs" class="hover:text-white transition">Frequently Answered Questions</a></li>',
        "                </ul>",
        f"            {c}",
        "",
        f'            {o} class="space-y-3">',
        '                <h4 class="text-white font-bold uppercase tracking-wider text-[11px]">Intake Line</h4>',
        f'                {o} class="text-sm font-bold text-white"><a href="tel:9544017797" class="hover:text-blue-400 transition">(954) 401-7797</a>{c}',
        '                <p class="text-[11px] leading-relaxed text-slate-500">Available for urgent hospital discharge routing across Miami-Dade, Broward, and Palm Beach Counties.</p>',
        f"            {c}",
        "",
        f"        {c}",
        "",
        f'        {o} class="max-w-7xl mx-auto px-6 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-slate-500">',
        f"            {o}>&copy; {year} All In One Medical Group LLC. All rights reserved.{c}",
        f'            {o} class="flex gap-6">',
        "                <span>South Florida Deployment Logistics</span>",
        "                <span>Not Medical Advice</span>",
        f"            {c}",
        f"        {c}",
        "    </footer>",
    ]
    return "\n".join(lines)

STICKY = """    <div class="fixed bottom-0 left-0 right-0 lg:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-3.5 grid grid-cols-2 gap-3 z-50 shadow-xl">
        <a href="tel:9544017797" class="bg-slate-900 text-white font-black text-center uppercase text-xs py-4 rounded-xl tracking-wider shadow-sm transition active:bg-black">📞 Call Intake</a>
        <a href="/faqs" class="bg-blue-600 text-white font-black text-center uppercase text-xs py-4 rounded-xl tracking-wider shadow-sm transition active:bg-blue-700">Request Fleet</a>
    </div>"""

FOOTER_BLOCK = build_footer() + "\n\n" + STICKY

(VIEWS / "partials" / "site-chrome.html").write_text(FOOTER_BLOCK + "\n")
(VIEWS / "partials" / "footer.html").write_text(build_footer("<%= new Date().getFullYear() %>") + "\n")
(VIEWS / "partials" / "sticky-mobile.html").write_text(STICKY + "\n")

SKIP = {"head.html", "header.html", "close.html", "site-chrome.html", "footer-snippet-part1.html", "footer.html", "sticky-mobile.html"}
html_files = [p for p in VIEWS.rglob("*.html") if p.name not in SKIP]

for path in html_files:
    text = path.read_text()
    text = re.sub(r"\n\s*<footer[\s\S]*?</footer>", "", text)
    text = re.sub(r"\n\s*<div class=\"(?:fixed|sticky) bottom-0[\s\S]*?</div>", "", text)
    text = text.replace("</html>>", "</html>")
    text = re.sub(r"\s*</body>\s*(?:</html>\s*)?$", f"\n\n{FOOTER_BLOCK}\n\n</body>\n</html>\n", text)
    path.write_text(text)
    print("updated", path.relative_to(VIEWS))

print("done")
