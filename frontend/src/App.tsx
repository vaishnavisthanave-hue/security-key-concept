import { useState } from "react";
import { getData, verifyKey } from "./Service/api";




function App() {

  const [apiKey, setApiKey] =
    useState<string>("");

  const [message, setMessage] =
    useState<string>("");

  const [loading, setLoading] =
    useState<boolean>(false);


  const handleVerify = async () => {

    try {

      setLoading(true);
      setMessage("");


      // Frontend se "hello world" jayega
      if (!apiKey.trim()) {

        setMessage(
          "Please enter API key"
        );

        return;
      }


      console.log(
        "Frontend value:",
        apiKey
      );


      // Direct plain text backend ko send
      const response =
        await verifyKey(apiKey);


      setMessage(
        response.message
      );


    } catch (error: any) {

      console.error(
        "Verification error:",
        error
      );


      if (
        error.response?.data?.message
      ) {

        setMessage(
          error.response.data.message
        );

      } else {

        setMessage(
         error.message
        );
      }


    } finally {

      setLoading(false);

    }
  };
const handleGetData = async () => {
  try {
    setLoading(true);
    setMessage("");
const apiKey = import.meta.env.VITE_API_KEY;
console.log("apieley" , apiKey);
    if (!apiKey.trim()) {
      setMessage("Please enter secret key");
      return;
    }

    console.log("Secret key:", apiKey);

    const response = await getData(apiKey);

    console.log("Response:", response);

    setMessage(response.message);

  } catch (error: any) {

    console.error(
      "Get data error:",
      error
    );

    if (error.response?.data?.message) {
      setMessage(
        error.response.data.message
      );
    } else {
      setMessage(
        error.message
      );
    }

  } finally {
    setLoading(false);
  }
};

  return (

    <div
      style={{
        width: "400px",
        margin: "100px auto",
        fontFamily: "Arial",
      }}
    >

      <h2>
        Secure API Key Verification
      </h2>


      <input
        type="text"
        placeholder="Enter API Key"
        value={apiKey}
        onChange={(e) =>
          setApiKey(e.target.value)
        }
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "15px",
          boxSizing: "border-box",
        }}
      />


      <button
        onClick={handleVerify}
        disabled={loading}
        style={{
          width: "100%",
          padding: "12px",
          cursor: "pointer",
        }}
      >

        {loading
          ? "Verifying..."
          : "Verify Key"}

      </button>
<button
  onClick={handleGetData}
  disabled={loading}
>
  {loading ? "Getting..." : "Get Data"}
</button>

      {message && (

        <p
          style={{
            marginTop: "20px",
          }}
        >
          {message}
        </p>

      )}

    </div>
  );
}

export default App;