import textwrap,html,sys
OUT="/Users/lamnguyen/PERSONAL PROJECT/portfolio/src/assets/images/cases/diagrams/"
F="Inter, Helvetica, Arial, sans-serif"
def lines(x,y,txt,w,size,fill="#1F2226",weight=400,lh=1.3):
    out=[];
    for i,l in enumerate(textwrap.wrap(txt,w)):
        out.append(f'<text x="{x}" y="{y+i*size*lh:.0f}" font-family="{F}" font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="middle">{html.escape(l)}</text>')
    return "".join(out)
def make(name,title,stages,pain_idx,pain,fixes,lab="WHAT CHANGED"):
    n=len(stages); W=640; pad=24; rh=84 if n<6 else 70; gap=10; top=120
    H=top+n*(rh+gap)+60
    s=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">',f'<rect width="{W}" height="{H}" fill="#FFF8EC"/>']
    for i,l in enumerate(textwrap.wrap(title,44)):
        s.append(f'<text x="{pad}" y="{40+i*30}" font-family="{F}" font-size="24" font-weight="700" fill="#1F2226">{html.escape(l)}</text>')
    s.append(f'<text x="{pad}" y="{top-12}" font-family="{F}" font-size="14" font-weight="700" fill="#8A5A3B" letter-spacing="1">STEP</text>')
    s.append(f'<text x="{pad+222}" y="{top-12}" font-family="{F}" font-size="14" font-weight="700" fill="#8A5A3B" letter-spacing="1">{lab}</text>')
    for i,st in enumerate(stages):
        y=top+i*(rh+gap); hot=i in pain_idx
        s.append(f'<rect x="{pad}" y="{y}" width="200" height="{rh}" rx="12" fill="{"#FFC93C" if hot else "#FFFFFF"}" stroke="#1F2226" stroke-width="2"/>')
        s.append(f'<text x="{pad+14}" y="{y+24}" font-family="{F}" font-size="14" font-weight="600" fill="#5E6168">{i+1:02d}</text>')
        s.append(f'<text x="{pad+14}" y="{y+rh-18}" font-family="{F}" font-size="20" font-weight="700" fill="#1F2226">{html.escape(st)}</text>')
        if i<n-1: s.append(f'<path d="M{pad+100} {y+rh+1} l0 {gap-2}" stroke="#1F2226" stroke-width="2"/>')
        s.append(f'<rect x="{pad+212}" y="{y}" width="{W-2*pad-212}" height="{rh}" rx="12" fill="#F3E6CC"/>')
        ls=textwrap.wrap(fixes[i],34); y0=y+rh/2-(len(ls)-1)*12+7
        for j,l in enumerate(ls): s.append(f'<text x="{pad+228}" y="{y0+j*24:.0f}" font-family="{F}" font-size="19" fill="#1F2226">{html.escape(l)}</text>')
    yb=top+n*(rh+gap)+8
    s.append(f'<rect x="{pad}" y="{yb}" width="22" height="22" rx="5" fill="#FFC93C" stroke="#1F2226" stroke-width="2"/>')
    s.append(f'<text x="{pad+34}" y="{yb+18}" font-family="{F}" font-size="18" fill="#1F2226"><tspan font-weight="700">Where people got stuck: </tspan>{html.escape(pain)}</text>')
    s.append('</svg>'); open(OUT+name+".svg","w").write("".join(s)); return W,H
make("o2o-journey","VinFast: one buying path from first ad to owner",["Awareness","Consideration","Deal","Experience","Loyalty"],[1,2],"Buyers waited at each online to offline hand-off",
 ["Ads, the website and test-drive events","AI chat, cost tool, home test drives","Online deposit, e-KYC and e-contract","Owner portal, service booking, delivery points","Referral platform and service visits"],lab="ONLINE AND OFFLINE STEPS ON ONE MAP")
make("shopee-pickup","VinFast on Shopee: from order to pickup",["Find the scooter","Order and pay","Confirmation","Pickup in person"],[1],"No way to edit an order, so buyers cancelled",
 ["14 models re-listed by hand","Q&A and quick replies on vouchers, address and payment","In-stock listings and a daily order review","One pickup point per city, ID on the government app"])
make("driver-journey","Xanh SM: how a future driver decides to join",["Awareness","Consideration","Registration","Interview"],[0,1],"Every driver group got the same message",
 ["Community posts and livestreams with real drivers","Landing pages and talks on income and rules","A short sign-up path with clear steps","Referrals from drivers and employees"])
make("b2b-buyer-journey","VinDynamics: how AI labs buy robotics data",["Awareness","Active Search","Consideration","Validation","Close","Onboarding","Expansion"],[3],"Proof is the riskiest step for the buyer",
 ["Being cited by AI assistants as the search goal","Site built around the engineer's own steps","Dataset pages in the sitemap","Free data sample as the main ask","Inquiry routed to sales in Teams","BD takes over","BD takes over"])
