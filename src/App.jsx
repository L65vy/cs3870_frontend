import Contacts from "./Contacts.jsx";
import DeleteContact from "./DeleteContact.jsx";
import AddContact from "./AddContact.jsx";
import Signup from "./Signup.jsx";
import Login from "./Login.jsx";
import Layout from "./components/Layout.jsx";
import { Route } from "react-router-dom";

function App() {
  return (
    <>
      <Route
        path="/"
        element={
          <Layout title="Phone Contacts App">
            <Home />
          </Layout>
        }
      />
      <Route
        path="/contacts"
        element={
          <Layout title="Contacts List">
            <Contacts />
          </Layout>
        }
      />
      <Route
        path="/add"
        element={
          <Layout title="Add Contact">
            <AddContact />
          </Layout>
        }
      />
      <Route
        path="/delete"
        element={
          <Layout title="Delete Contact">
            <DeleteContact />
          </Layout>
        }
      />
      <Route
        path="/update"
        element={
          <Layout title="Update Contact">
            <UpdateContact />
          </Layout>
        }
      />
      {/* NEW ROUTES */}
      <Route
        path="/signup"
        element={
          <Layout title="Signup">
            <Signup />
          </Layout>
        }
      />
      <Route
        path="/login"
        element={
          <Layout title="Login">
            <Login />
          </Layout>
        }
      />
      {/* default */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </>
  );
}

export default App;
