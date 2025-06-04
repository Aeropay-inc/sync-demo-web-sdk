import './App.css';
import { openWidget } from "aerosync-web-sdk";

function openAerosyncWidget() {

  let token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJiOTQ4YTNkMGMzNzY0NmZhYjY1M2RmNjgyM2JmMTZmNCIsInVzZXJQYXNzd29yZCI6IjhiMzJhMTlhNDNkNjQyYTg5YjE3ZGFiMmE5MzEzOGE5IiwiQ2xpZW50SWQiOiJlMDU5YzE2OS1lNWRkLTRlN2UtYmY5ZC0xZWU3NWEzOTU0ZjMiLCJDbGllbnROYW1lIjoiU3ludGhldGljIFRlc3RpbmciLCJzZXNzaW9uSWQiOiIxNDQ2YTMxZjQ3YTY0NjcyYTcwZWJkZjA0M2RhMWE1MCJ9.8tPsVqHmn_Qy_KzpCGxV3GQSQniwbFf36BGvrrj8HAI"; // Signature to instigate Aerosync services

  let widgetRef = openWidget({
    id: "widget",
    iframeTitle: "Connect",
    environment: "qa",
    token: token,
    style: {
      width: "375px",
      height: "688px",
      bgColor: "#000000",
      opacity: 0.7,
    },
    onEvent: function (event, type) {
      console.log("onEvent", event, type);
    },
    onLoad: function () {
      console.log("onLoad");
    },
    onSuccess: function (event) {
      console.log("onSuccess", event);
    },
    onClose: function () {
      console.log("onClose");
    },
    onError: function (event) {
      console.log("onError", event);
    },
  });
  widgetRef.launch();
}

function App() {
  const styles = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#f5f5f5',
    },
    title: {
      marginBottom: '20px',
      fontSize: '24px',
      fontWeight: 'bold',
    },
    button: {
      padding: '12px 24px',
      fontSize: '16px',
      backgroundColor: '#4CAF50',
      color: '#fff',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
    }
  };
  return (
    <div className="App">
      <div style={styles.container}>
        <div style={styles.title}>Aerosync Web SDK</div>
        <button
          id="openBank"
          style={styles.button}
          onClick={openAerosyncWidget}
        >
          Connect Bank
        </button>
        <div id="widget" style={{ marginTop: '40px' }}></div>
      </div>
    </div>
  );
}

export default App;
