"use client";

import React from "react";
import useAuth from "@/hooks/useAuth";
import ProfileCard from "@/components/dashboard/ProfileCard";
import Loading from "@/components/ui/Loading";
import { parseMongoDate } from "@/utils/parseMongoDate";
import { useGetUserQuery } from "@/redux/api/usersApi";

const MemberProfile = () => {
  const { user } = useAuth();

  const { data: userInfo, isLoading } = useGetUserQuery(user?.email, {
    skip: !user?.email,
  });

  if (isLoading || !userInfo) return <Loading />;

  const registeredAtDate = parseMongoDate(userInfo.member_since);

  return (
    <div className="w-11/12 mx-auto py-10">
      <ProfileCard
        name={userInfo.name}
        email={userInfo.email}
        photoURL={userInfo.photoURL}
        dateLabel="Member Since"
        date={registeredAtDate}
      />
    </div>
  );
};

export default MemberProfile;
