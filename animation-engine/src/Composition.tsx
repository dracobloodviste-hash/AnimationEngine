import { CalculateMetadataFunction, Composition, Interactive } from "remotion";

type Props = {};

const calculateMetadata: CalculateMetadataFunction<Props> = () => {
  return {};
};

export const MyComposition = () => {
  return (
    <Composition
      id="MyComp"
      component={MyComponent}
      durationInFrames={450}
      fps={60}
      width={1920}
      height={1080}
      calculateMetadata={calculateMetadata}
    />
  );
};

export const MyComponent: React.FC<Props> = () => {
  return (
    <>
      <Interactive.Div
        name="Text"
        style={{
          position: "absolute",
          translate: "588.6px 328.4px",
          fontFamily: "sans-serif",
          fontSize: 54,
          color: "white"
        }}
      >Text</Interactive.Div>
    </>
  );
};
