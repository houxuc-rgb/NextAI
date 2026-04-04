import Speech from "speak-tts";
import { useEffect } from "react";
import { Button } from "antd";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";

let speech;

const TestSpeech = () => {
  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition,
    isMicrophoneAvailable,
  } = useSpeechRecognition();

  useEffect(() => {
    speech = new Speech();
    speech
      .init({
        volume: 1,
        lang: "en-US",
        rate: 1,
        pitch: 1,
        voice: "Google US English",
        splitSentences: true,
      })
      .then((data) => {
        console.log("Speech initialized", data);
      })
      .catch((e) => {
        console.error("An error occurred while initializing : ", e);
      });
  }, []);

  const handleButtonClick = () => {
    // speech
    //   .speak({
    //     text: "this is a test of the speech synthesis library.",
    //     queue: false,
    //     listeners: {
    //       onstart: () => {
    //         console.log("Started utterance");
    //       },
    //       onend: () => {
    //         console.log("Finished utterance");
    //       },
    //     },
    //   })
    //   .then(() => {
    //     console.log("Success.");
    //   })
    //   .catch((e) => {
    //     console.error("An error occurred while speaking : ", e);
    //   });
    console.log(
      "Browser Supports Speech Recognition: ",
      browserSupportsSpeechRecognition,
    );
    console.log("Microphone Available: ", isMicrophoneAvailable);
    // console.log("Transcript: ", transcript);
    // console.log("Listening: ", listening);
  };

  const handleRecordingStart = () => {
    resetTranscript();
    SpeechRecognition.startListening({ continuous: true });
  };

  const handleRecordingEnd = () => {
    SpeechRecognition.stopListening();
  };

  return (
    <>
      <Button onClick={handleRecordingStart}>RecordingStart</Button>
      <Button onClick={handleRecordingEnd}>RecordingEnd</Button>
      <div style={{ color: "blue", margin: 9 }}>
        Current Transcript: {transcript}
      </div>
      <div style={{ color: "green", margin: 9 }}>
        Listening: {listening.toString()}
      </div>
    </>
  );
};
export default TestSpeech;
