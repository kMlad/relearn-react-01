/// <reference types="vite/client" />

import componentsImage from "../assets/components.png";
import propsImage from "../assets/config.png";
import jsxImage from "../assets/jsx-ui.png";
import stateImage from "../assets/state-mgmt.png";

export type CoreConcept = {
  image: string;
  title: string;
  description: string;
};

export const coreConcepts: CoreConcept[] = [
  {
    image: componentsImage,
    title: "Components",
    description: "The core UI building block - compose the user inrerface by combining components",
  },
  {
    image: jsxImage,
    title: "JSX",
    description: 		"Return (potentially) dynamic HTML(ish) code to define the actual markup that will be rendered",
  },
  {
    image: propsImage,
    title: "Props",
    description: 		"Make components configurable (and therefore reusable) by passing input data to them.",
  },
  {
    image: stateImage,
    title: "State",
    description: "React-managed data which, when changed, causes the component to re-render and the UI to update.",
  }
]
