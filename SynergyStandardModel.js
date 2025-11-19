/**
 * Synergy Standard Model 1.7
 * Created by Wesley Long on 4/24/2025.- Synergy Research
 * (License preamble omitted for brevity)
 */

class SynergyStandardModel{
    constructor(){
        this.dc = 2240;
        this.pi = { a:3940245000000, b:2217131, c:1253859750000 };
        this.pin ={ a:20250000, b:194580, c:61919, d:2217131 };
        this.bu = { a:1352, b:5.442245307660239, c:1.2379901546155434e-34 }
        this.fe = {a:1084554109,b:5000000000};
        // NOTE: Qp and Qa calls in constructor will cause recursive error
        // if called before Qp and Qa methods are fully defined.
        // For the worker, we assume the class is fully loaded before instantiation.
        this.cx = this.Qa().cx;
        this.cy = this.Qa().cy;
        this.SC = 1/162;
    }
    // SyMod
    sym(n) {
        const sq = Math.pow(3, 2);
        return this.rd(sq - (n / sq - this.fl(n / sq)) * sq);
    }
    // Digtal Root
    dr(n) { return this.sym(this.sym(n)); }
    // Polar Root
    pr(n) { return this.sym(n); }
    // Group Number
    grp(n) {
        const th = 3;
        return this.rd(Math.pow(th, 2) - ((n) / th - this.fl((n) / th)) * Math.pow(th, 2));
    }
    rd(n) { return Math.round(n); }
    fl(n) { return Math.floor(n); }
    nroot(x, n) {
        try {
            const neg = (n % 2 === 1) && (x < 0);
            if (neg) { x = -x; }
            const pos = Math.pow(x, 1 / n);
            const nCheck = Math.pow(pos, n);
            if (Math.abs(x - nCheck) < 1 && (x > 0 === nCheck > 0)) {
                return neg ? -pos : pos;
            }
        } catch (e) {
            console.error(e);
        }
    }
    // Synergy Gauss’s Law (Electric Field from Structured Charge)
    gaussE(rho) {
        const q = this.Qp();
        return rho * q.C * q.Z0;
    }
    // Synergy Gauss’s Law for Magnetism (No Magnetic Monopoles)
    gaussB(B) { return B * 0; }
    // Synergy Faraday’s Law (Structured Electromagnetic Wave Propagation)
    faraday(E) {
        const q = this.Qp();
        return -1 * (E / q.C);
    }
    // Synergy Ampère-Maxwell Law (Structured Charge-Mass Interactions)
    ampere(J, E) {
        const q = this.Qp();
        return (q.Z0 / q.C) * J + (1 / q.C ** 2) * (E);
    }
    // Synergy Syπ Position (Inverse)
    Px(n=1){
        return this.pin.a * (this.pin.b - (this.pin.c * n)) / (this.pin.d * n);
    }
    // Synergy Syπ Equation (Simplified)
    П(n=162){ return this.pi.a / ((this.pi.b * n ) + this.pi.c); }
    PI(n=162){ return this.pi.a / ((this.pi.b * n ) + this.pi.c); }
    // Synergy Coupling Equation
    F(n=11){
        return n + (Math.sqrt(Math.sqrt(2) + (1 / Math.sqrt((15**2) + (1 / Math.sqrt(((n + 5) * 20) - (1 / 20)))))) - 1);
    }
    // Feyn-Wolfgang Equation
    Fw(n=11){
        let mx = Math.sqrt(2) + (1 / Math.sqrt((15**2) + (1 / Math.sqrt(((n + 5) * 20) - (1 / 20)))));
        let a = n + (Math.sqrt(mx) - 1);
        return 1/(a * (a + 1));
    }
    // Feyn-Wolfgang Equation (Simplified)
    Fe(n=11){
        let a = n + (this.fe.a/this.fe.b);
        return 1/(a * (a + 1));
    }
    // Synergy Feyn Plank constant
    Fh(){
        const f = this.Fe(11);
        const m = this.Ma(1/f);
        const H = this.Mn()*(10**2)
        return m/H;
    }
    // Synergy Feyn Plank constants
    Fhc(){
        // The original code relies on global `sy` instance, which is not available here.
        // We will assume `sy` is the current instance (`this`) for internal calls.
        const sy = this;
        let Gn=sy.Fx(11,-Math.sqrt(4538));
        const h = this.Fh();
        const hb = this.Fhbar();
        const G = this.Fe(Gn);
        const c = this.Qa().cy;
        const ε0 = this.Qa().ε0;
        const k = this.Ma((88**2)*1957);
        const tp = Math.sqrt((hb*G)/(c**5));
        const lp = Math.sqrt((hb*G)/(c**3));
        const mp = Math.sqrt((hb*c)/G)
        const Tp = Math.sqrt((hb*(c**5))/(G*(k**2)));
        const qp = Math.sqrt( 4*this.PI()*ε0*hb*c);
        return {h,hb,tp,lp,mp,Tp,qp}
    }
    // Synergy Feyn Plank reduced constant
    Fhbar(){
        const h = this.Fh();
        return h/(2*this.PI(h));
    }
    // Synergy Feyn Plank Radius
    Fr(m){
        return 4*(this.Fhbar()/(m*this.Qa().cx));
    }
    // Feyn-Pencil Equation - based on Feynman's quote about the Fine-structure constant "how did God push his pencil"
    Fx(n,p){
        let PI = this.П(p);
        let pi = 100/PI;
        let g = (Math.sqrt(5)/2)+.5;
        let ga = 360/(g**2)
        return ((pi*n)-(ga/1000))**2;
    }
    // Synergy Quark Types
    Ed(q){
        // The original code relies on global `sy` instance, which is not available here.
        const sy = this;
        switch(q){
            case"u": return sy.Ma(1957*((1/22)**2));
            case"d": return sy.Ma(1957*((1/14)**2));
            case"s": return sy.Ma(1957*((1/3.25)**2));
            case"c": return sy.Ma(1957*((1/1.126)**2));
            case"b": return sy.Ma(1957*((1/2)**2));
            case"t": return sy.Ma(1957*((1/13)**2));
        }
    }
    // Synergy Particles
    Ep(q1,q2,q3){
        const Q1 = this.Ed(q1);
        const Q2 = this.Ed(q2);
        const Q3 = this.Ed(q3);
        return Math.sqrt(Q1+Q2+Q3)/1111111111111;
    }
    // Synergy Elements
    El(e,p,n){
        const me = this.Ma(1);
        const mp = this.Ma(1836.1813326060937);
        const mn = this.Ma(1838.1813326060937);
        const pc = mp*p;
        const nc = mn*n;
        const ec = me*e;
        return (pc+nc+ec)-((pc+nc+ec)*this.Fw(11));
    }
    // Bubble Mass Base Equation
    Mb(n=73271409227666580000){
        let cal = ((n/216)/100)*9;
        return cal;
    }
    // Bubble Mass Detect???
    Md(n=1, p=this.Mb()){
        let m1 = this.Ma(p);
        let m2 = ((n-m1)/2.16)*this.PI(n);
        return {n,p, m2, rat:(m2/m1), comp:(n/m2)};
    }
    Me(n=1,c=1){
        return this.Ma(this.Mx(1/(c*n)))
    }
    // Synergy Bubble Mass Index
    Mi(n=1) {
        const M = Math.sqrt(2) + (1 / (n * (1 / Math.pow(10, 2))));
        return this.dc / Math.sqrt(M);
    }
    // Synergy Bubble Mass Index (inverse)
    Mxi(n=1) {
        const dc = 2240;
        const sqrt2 = Math.sqrt(2);
        const result = 100 / (((dc / n) ** 2) - sqrt2);
        return result;
    }
    // Synergy Bubble Mass Natural Limit
    Mn(){
        return this.Mi((2240/(Math.sqrt(5)/2))*(10**15))
    }
    // Synergy Bubble Mass Position (Inverse)
    Mx(n=1){
        return n / (this.bu.a * this.bu.b * this.bu.c)
    }
    // Synergy Bubble Mass Equation (Simplified)
    Ma(n = 1, units = false) {
        return n * this.bu.a * this.bu.b * this.bu.c;
    }
    // Synergy Bubble Mass Grain Equation (Simplified)
    Mv(n = 1, i,units = false) {
        return n * i * this.bu.b * this.bu.c;
    }
    // Quadrian e
    Qe(){
        const q = Math.sqrt(5)/2;
        const g = q+.5;
        return Math.sqrt(g*(5-(13/30)));
    }
    // Quadrian Speed Equation
    Qs(n){
        return (Math.pow(10, 7) * (30 - (1 / (Math.pow(10, 3) - n))))-((2 * n) / Math.sqrt(5));
    }
    // Quadrian Path Equation
    Qp(n) {
        return (30 - 1 / (Math.pow(10, 3) - n)) - (2 * n / (Math.pow(10, 7) * Math.sqrt(5)));
    }
    // Quadrian Arena Model
    Qa() {
        // The original code relies on global `sy` instance, which is not available here.
        const sy = this;
        const Z = 1/2/4/8/7/5;
        const q = Math.sqrt(Math.pow(1, 2) + Math.pow(0.5, 2));
        const D = 8*q;
        const sqrt2 = Math.sqrt(2);
        const θx = (q + 0.5) * (15 + sqrt2);
        const θy = 90 - θx;
        const θz = θy * 2;
        const θv = θy - θx;
        const θu = θz * 7;
        const PNa = 4 * θx + 3 * θy;
        const PEa = 3 * θx + 4 * θy;
        const PEp = θu + θx;
        const PNp = θu + θy;
        const PNd = Math.pow(10, 3)-PNp;
        const PEd = Math.pow(10, 3)-PEp;
        const pxz = Z*θx;
        const pyz = Z*θy;
        const Pe = D+pxz;
        const Pn = D+pyz;
        const K = Pn-Pe;
        const pt = PEd/PNd;
        const ptm = sy.Ma(sy.Mi(pt)); //(Experimental)
        const cy = sy.Qs(PNp);
        const cx = sy.Qs(PEp);
        const C = sy.Me(1, cy);
        const μ0 = (4*sy.PI(162))*(10e-8)
        const ε0 = 1/(μ0*(cy**2));
        const ZO = C / ε0;
        const id = ε0 * μ0 * (cy**2);
        const cz = Math.sqrt(1/(ε0*μ0));
        return { id,q, θx, θy, θv, θz, θu, PNa, PEa, PNp, PEp, PNd,PEd,pt,ptm,pxz,pyz,K,C,ZO,ε0,μ0,cy, cx ,cz};
    }

    // --- CALCULATION FOR VISUALIZATION (New Method) ---
    calculatePath(iterations, scaleFactor) {
        const points = [];
        let currentN = 1.0;

        // Use an accessible Synergy function that changes based on 'n'
        // We'll use the П (Synergy Syπ) function as it's simple and returns a useful float.
        for (let i = 0; i < iterations; i++) {
            // Recalculate 'n' based on a simple iterative process
            currentN = currentN + (this.dr(i) || 1) / 10000;
            if (currentN === 0) currentN = 0.001; // Avoid division by zero

            // 1. Calculate the Syπ value based on the current iteration number
            const piVal = this.П(currentN);

            // 2. Use a second, different calculation for the Z component
            const fVal = this.F(currentN % 20); // Using F for complex fluctuation

            // 3. Map the results to X, Y, Z coordinates
            // We scale the large numbers down to fit the cube arena (e.g., +/- 5 units)
            const x = (piVal - 3.14159) * 10000000000 * scaleFactor;
            const y = (currentN % 5) - 2.5; // Simple iteration for Y
            const z = (fVal - 11) * 1000 * scaleFactor;

            points.push({x, y, z});
        }

        return points;
    }
}
