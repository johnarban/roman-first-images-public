import type { TourSetup } from "../types";
import { goToView, flyToMainImage, showComparison, flyThrough, viewFromPlace, withZoom, flyToAndFadeComparison } from "./tourActions";
import type { WtmlLoaderReturn } from "../composables/useWtmlLoader";
import { tourFText } from "../embargo/tourText-embargo";
import { featuredImagesetsSetup } from "./utils";


export function createTourF(wtml: WtmlLoaderReturn): TourSetup[] {
  featuredImagesetsSetup(wtml);

  return [
    {
      // opening shot, zoomed in close
      id: "intro",
      title: "",
      text: tourFText["intro"].text,
      setup: async (_step, _oldStep, options) => {
        showComparison(null);
        goToView(tourFText["initialPosition"]);
      },
      showSlider: false,
      showLabels: false,
      showOptions: false,
      showRomanView: false,
      showWebbView: false,
      showHubbleView: false,
      disabledButtons: ["controls", "about-image", "info", "images"],
    },
    {
      // slow zoom and pan out to the image center
      id: "zoom-out",
      title: "",
      text: tourFText["zoom-out"].text,
      setup: async (_step, _oldStep, options) => {
        showComparison(null);
        flyToMainImage(wtml, options?.instant ? 0 : 5);
      },
      showSlider: false,
      showLabels: false,
      showOptions: false,
      showRomanView: false,
      showWebbView: false,
      showHubbleView: false,
      disabledButtons: ["controls", "about-image", "info", "images"],
    },
    {
      id: "roman-explore",
      instructional: true,
      title: "",
      text: tourFText["roman-explore"].text,
      showGesture: true,
      setup: async () => {
        showComparison(null);
        flyToMainImage(wtml, 0);
      },
      showSlider: false,
      showLabels: false,
      showOptions: false,
      showRomanView: false,
      showWebbView: false,
      showHubbleView: false,
      disabledButtons: ["controls", "about-image", "info", "images"],
    },
    {
      id: "roman-fov",
      instructional: true,
      title: "",
      text: tourFText["roman-fov"].text,
      showGesture: false,
      setup: async () => {
        showComparison(null);
        flyToMainImage(wtml, 0);
      },
      showLabels: false,
      showOptions: true,
      showRomanView: true,
      disabledButtons: ["about-image", "info", "images"],
    },
    {
      id: "slider",
      instructional: true,
      title: "",
      text: tourFText["slider"].text,
      setup: async () => {
        showComparison(null);
        flyToMainImage(wtml, 0);
      },
      showOptions: true,
      showSlider: true,
      showRomanView: false,
      showHubbleView: false,
      showWebbView: false,
      disabledButtons: ["about-image", "info", "images"],
    },
    {
      // compare with other telescopes
      openSliderPickers: true,
      id: "compare",
      title: "",
      text: tourFText["compare"].text,
      comparisons: ["tourF-zoom-hst"],
      setup: async (_step, _oldStep, options) => {
        flyToAndFadeComparison("tourF-zoom-hst", options?.instant ? 0 : 5);
      },
      showOptions: false,
      showSlider: true,
      showRomanView: false,
      showHubbleView: false,
      showWebbView: false,
      showLabels: false,
      disabledButtons: ["about-image", "info", "images"],
    },
    {
      id: "objects",
      instructional: true,
      title: "",
      text: tourFText["objects"].text,
      setup: async () => {
        showComparison(null);
        flyToMainImage(wtml, 0);
      },
      showOptions: false,
      showSlider: true,
      showRomanView: false,
      showHubbleView: false,
      showWebbView: false,
      showLabels: true,
      disabledButtons: ["about-image", "info", "images"],
    },
    {
      // where to next
      id: "where-next",
      instructional: true,
      title: "",
      text: tourFText["where-next"].text,

      setup: async () => {
        showComparison(null);
      },
      showOptions: false,
      showSlider: true,
      showRomanView: false,
      showHubbleView: false,
      showWebbView: false,
      showLabels: true,
    },
  ];
}
