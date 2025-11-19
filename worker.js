import { SynergyStandardModel } from './SynergyStandardModel.js';

const sy = new SynergyStandardModel();

self.onmessage = function(e) {
    const { action, payload } = e.data;

    let result;
    try {
        switch (action) {
            case 'calculateAll':
                let Gn = sy.Fx(11, -Math.sqrt(4538));
                let Kn = (Gn ** 2) * sy.Mx(sy.Fe(Gn));
                let KN = 109781207649127250000000000000000;
                result = {
                    quadrianArena: sy.Qa(),
                    pi: sy.PI(162),
                    quadrianRatio: sy.Qa().q,
                    goldenRatio: sy.Qa().q + 0.5,
                    goldenRatioReciprocal: sy.Qa().q - 0.5,
                    quadrianEuler: sy.Qe(),
                    lightSpeedEast: sy.Qa().cx,
                    lightSpeedNorth: sy.Qa().cy,
                    vacuumPermeability: sy.Qa().μ0,
                    vacuumPermittivity: sy.Qa().ε0,
                    inertialImpedance: sy.Qa().C,
                    charImpedance: sy.Qa().ZO,
                    emIdentity: sy.Qa().id,
                    fineStructure: 1 / sy.Fe(11),
                    gravity: sy.Fe(Gn),
                    kilogramKn: sy.Ma(Kn),
                    kilogramKN: sy.Ma(KN),
                    planckConstants: sy.Fhc(),
                    muonMagneticMoment: sy.Ma(10118108),
                    boltzmann: sy.Ma(15155008),
                    avogadro: sy.Ma(66111788),
                    eV: sy.Ma(175888888888),
                    electronMass: sy.Ma(1),
                    muonMass: sy.Ma(207),
                    protonMass: sy.Ma(1836.1813326060937),
                    neutronMass: sy.Ma(1838.1813326060937),
                    deuteronMass: sy.Ma(3669),
                    upQuark: sy.Ma(1957 * ((1 / 22) ** 2)),
                    downQuark: sy.Ma(1957 * ((1 / 14) ** 2)),
                    strangeQuark: sy.Ma(1957 * ((1 / 3.25) ** 2)),
                    charmQuark: sy.Ma(1957 * ((1 / 1.126) ** 2)),
                    bottomQuark: sy.Ma(1957 * ((1 / 2) ** 2)),
                    topQuark: sy.Ma(1957 * ((1 / 13) ** 2)),
                    electronNeutrino: sy.Ma((1 / 66111788) * 0.5),
                    muonNeutrino: sy.Ma((1 / (19 * 523523))),
                    tauNeutrino: sy.Ma(((1 / 2.61) / (19 * 523523))),
                    higgsBoson: sy.Ma(244625),
                    wStrongBoson: sy.Ma(154560),
                    zWeakBoson: sy.Ma(176130),
                    strongForce: sy.Ma(273),
                    weakForce: sy.Ma(156328),
                    H: sy.El(1, 1, 0),
                    Li: sy.El(3, 3, 3),
                    O: sy.El(8, 8, 8),
                    Hg: sy.El(80, 80, 122),
                    S: sy.El(16, 16, 16),
                    Na: sy.El(11, 11, 11),
                    Au: sy.El(79, 79, 118),
                    Ag: sy.El(47, 47, 60),
                    Cs: sy.El(55, 55, 55),
                    Be: sy.El(4, 4, 5),
                };
                break;
            case 'calculateCustom':
                const { method, args } = payload;
                if (sy[method] && typeof sy[method] === 'function') {
                    result = sy[method](...args);
                } else {
                    throw new Error(`Invalid method: ${method}`);
                }
                break;
            default:
                throw new Error(`Unknown action: ${action}`);
        }
        self.postMessage({ status: 'success', action, payload, result });
    } catch (error) {
        self.postMessage({ status: 'error', action, payload, error: error.message });
    }
};
