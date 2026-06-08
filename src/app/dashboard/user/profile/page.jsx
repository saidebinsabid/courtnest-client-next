"use client";

import React from "react";
import useAuth from "@/hooks/useAuth";
import ProfileCard from "@/components/dashboard/ProfileCard";
import Loading from "@/components/ui/Loading";
import { parseMongoDate } from "@/utils/parseMongoDate";
import { useGetUserQuery } from "@/redux/api/usersApi";

const UserProfile = () => {
  const { user } = useAuth();

  const { data: userInfo, isLoading } = useGetUserQuery(user?.email, {
    skip: !user?.email,
  });

  if (isLoading || !userInfo) return <Loading />;

  const registeredAtDate = parseMongoDate(userInfo.registered_at || userInfo.registerd_at);
  
  return (
    <div className="w-11/12 mx-auto py-10">
      <ProfileCard
        name={userInfo.name}
        email={userInfo.email}
        photoURL={userInfo.photoURL}
        dateLabel="Registration Date"
        date={registeredAtDate}
      />
    </div>
  );
};

export default UserProfile;
