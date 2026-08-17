"use client";

interface MyProfileProps {
  user: any;
}

export default function MyProfile({ user }: MyProfileProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">

      <h2 className="text-3xl font-bold text-green-700 mb-8">
        👤 My Profile
      </h2>

      <div className="grid md:grid-cols-2 gap-6">

        <div>
          <label className="font-semibold text-gray-500">
            Full Name
          </label>

          <div className="mt-2 border rounded-xl p-3 bg-gray-50">
            {user?.name}
          </div>
        </div>

        <div>
          <label className="font-semibold text-gray-500">
            Email
          </label>

          <div className="mt-2 border rounded-xl p-3 bg-gray-50">
            {user?.email}
          </div>
        </div>

        <div>
          <label className="font-semibold text-gray-500">
            Phone Number
          </label>

          <div className="mt-2 border rounded-xl p-3 bg-gray-50">
            {user?.phone}
          </div>
        </div>

        <div>
          <label className="font-semibold text-gray-500">
            Village
          </label>

          <div className="mt-2 border rounded-xl p-3 bg-gray-50">
            {user?.village}
          </div>
        </div>

        <div>
          <label className="font-semibold text-gray-500">
            District
          </label>

          <div className="mt-2 border rounded-xl p-3 bg-gray-50">
            {user?.district}
          </div>
        </div>

        <div>
          <label className="font-semibold text-gray-500">
            State
          </label>

          <div className="mt-2 border rounded-xl p-3 bg-gray-50">
            {user?.state}
          </div>
        </div>

      </div>

      <button className="mt-8 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl">
        Edit Profile
      </button>

    </div>
  );
}