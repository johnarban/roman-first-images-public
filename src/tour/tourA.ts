import type { TourSetup } from "../types";
import { goToView, flyToMainImage, flySequence, showComparison } from "./tourActions";
import type { WtmlLoaderReturn } from "../composables/useWtmlLoader";
import { tourAText } from "../embargo/tourText-embargo";
import { featuredImagesetsSetup } from "./utils";


export function createTourA(wtml: WtmlLoaderReturn): TourSetup[] {
  featuredImagesetsSetup(wtml);

  return [
    {
      // opening shot, zoomed in close
      id: "intro",
      title: "",
      text: tourAText["intro"].text,
      setup: async (_step, _oldStep, options) => {
        showComparison(null);
        goToView(tourAText["initialPosition"], options?.instant ?? false);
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
      text: tourAText["zoom-out"].text,
      setup: async (_step, _oldStep, options) => {
        showComparison(null);
        flyToMainImage(wtml, options?.instant ? 0 : 10);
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
      text: tourAText["roman-explore"].text,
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
      text: tourAText["roman-fov"].text,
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
      text: tourAText["slider"].text,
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
      // zoom back in and pan over to other locations
      id: "compare",
      title: "",
      text: tourAText["compare"].text,
      setup: async (_step, _oldStep, options) => {
        showComparison(null);
        if (options?.instant ?? false) {
          goToView(tourAText["initialPosition"], true);
        } else {
          flySequence([tourAText["initialPosition"]], 5);
        }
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
      text: tourAText["objects"].text,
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
      text: tourAText["where-next"].text,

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
