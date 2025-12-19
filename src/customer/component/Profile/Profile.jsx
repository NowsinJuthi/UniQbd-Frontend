import React from "react";
import { Helmet } from "react-helmet";
import Menu from "../Profile/Menu";

const Profile = () => {
  const user = {
    name: "Nowsin Juthi",
    email: "user@email.com",
    joined: "2024-01-01",
  };

  return (
    <>
      <Helmet>
        <title>Profile | UniQbd</title>
      </Helmet>

      <div className="min-h-screen p-6 grid grid-cols-12 gap-6 text-gray-100">
        <aside className="col-span-12 lg:col-span-3 bg-box p-5 rounded-xl">
          <Menu />
        </aside>

        <main className="col-span-12 lg:col-span-9 bg-box p-6 rounded-xl">
          <h1 className="text-3xl font-bold text-blue-400 mb-2">
            Hello, {user.name} 👋
          </h1>
          <p className="text-gray-400 mb-6">
            Manage your account information and orders
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-800 p-5 rounded-xl">
              <h3 className="text-gray-400 text-sm">Name</h3>
              <p className="text-blue-400">{user.name}</p>
            </div>
            <div className="bg-gray-800 p-5 rounded-xl">
              <h3 className="text-gray-400 text-sm">Email</h3>
              <p className="text-purple-400">{user.email}</p>
            </div>
            <div className="bg-gray-800 p-5 rounded-xl">
              <h3 className="text-gray-400 text-sm">Joined</h3>
              <p className="text-green-400">{user.joined}</p>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default Profile;
