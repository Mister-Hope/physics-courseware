/**
 * Slidev auto-imports components from each course's `components/` directory and the shared addon,
 * but disables `unplugin-vue-components` declaration generation.
 *
 * The TS 7.1 content mapper reports unknown components instead of silently treating them as `any`,
 * so declare the shared components here with their real types. The index signature keeps
 * course-local auto-imports working without enabling generation.
 */
import type { Component, Directive } from "vue";

import type BarMagnet from "../components/BarMagnet.vue";
import type CelestialEarth from "../components/CelestialEarth.vue";
import type CelestialMoon from "../components/CelestialMoon.vue";
import type CelestialPlanet from "../components/CelestialPlanet.vue";
import type CelestialSun from "../components/CelestialSun.vue";
import type ChartLabel from "../components/ChartLabel.vue";
import type CircuitBattery from "../components/CircuitBattery.vue";
import type CircuitBulb from "../components/CircuitBulb.vue";
import type CircuitMeter from "../components/CircuitMeter.vue";
import type CircuitResistor from "../components/CircuitResistor.vue";
import type CircuitRheostat from "../components/CircuitRheostat.vue";
import type CircuitSwitch from "../components/CircuitSwitch.vue";
import type CoordAxes from "../components/CoordAxes.vue";
import type CourseArrow from "../components/CourseArrow.vue";
import type CourseBottomBar from "../components/CourseBottomBar.vue";
import type CourseSlider from "../components/CourseSlider.vue";
import type CourseTopBar from "../components/CourseTopBar.vue";
import type DefinitionBox from "../components/DefinitionBox.vue";
import type FieldDots from "../components/FieldDots.vue";
import type FieldMark from "../components/FieldMark.vue";
import type Galvanometer from "../components/Galvanometer.vue";
import type GripHand from "../components/GripHand.vue";
import type Latex from "../components/Latex.vue";
import type NumberAxis from "../components/NumberAxis.vue";
import type PhoneCam from "../components/PhoneCam.vue";
import type Ruler from "../components/Ruler.vue";
import type SimpleAxis from "../components/SimpleAxis.vue";
import type Solenoid from "../components/Solenoid.vue";
import type SpringScale from "../components/SpringScale.vue";
import type SurfaceHatch from "../components/SurfaceHatch.vue";

declare module "vue" {
  export interface GlobalDirectives {
    vAfter: Directive<HTMLElement, string | number | undefined>;
    vClick: Directive<HTMLElement, string | number | undefined>;
    vClickHide: Directive<HTMLElement, string | number | undefined>;
  }

  export interface GlobalComponents {
    [name: string]: Component;

    BarMagnet: typeof BarMagnet;
    CelestialEarth: typeof CelestialEarth;
    CelestialMoon: typeof CelestialMoon;
    CelestialPlanet: typeof CelestialPlanet;
    CelestialSun: typeof CelestialSun;
    ChartLabel: typeof ChartLabel;
    CircuitBattery: typeof CircuitBattery;
    CircuitBulb: typeof CircuitBulb;
    CircuitMeter: typeof CircuitMeter;
    CircuitResistor: typeof CircuitResistor;
    CircuitRheostat: typeof CircuitRheostat;
    CircuitSwitch: typeof CircuitSwitch;
    CoordAxes: typeof CoordAxes;
    CourseArrow: typeof CourseArrow;
    CourseBottomBar: typeof CourseBottomBar;
    CourseSlider: typeof CourseSlider;
    CourseTopBar: typeof CourseTopBar;
    DefinitionBox: typeof DefinitionBox;
    FieldDots: typeof FieldDots;
    FieldMark: typeof FieldMark;
    Galvanometer: typeof Galvanometer;
    GripHand: typeof GripHand;
    Latex: typeof Latex;
    NumberAxis: typeof NumberAxis;
    PhoneCam: typeof PhoneCam;
    Ruler: typeof Ruler;
    SimpleAxis: typeof SimpleAxis;
    Solenoid: typeof Solenoid;
    SpringScale: typeof SpringScale;
    SurfaceHatch: typeof SurfaceHatch;
  }
}

export {};
