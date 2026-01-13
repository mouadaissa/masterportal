/**
 * @typedef {boolean|null} saoStatus If Sao and their options are enabled or not: null=Not supported/disabled, true=On, false=Off
 */
const state = {
    saoStatus: true,
    saoSettings: {
        intensity: 0.15,
        bias: 0.5,
        scale: 1.0,
        minResolution: 0.0,
        numSamples: 10,
        kernelRadius: 100,
        blendCutoff: 0.4,
        blendFactor: 1,
        blur: true
    }
};

export default state;
