import React, { useEffect, useState } from 'react'
import { Button } from '../ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { googleLogout, useGoogleLogin } from '@react-oauth/google';
import { FcGoogle } from "react-icons/fc";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
} from "@/components/ui/dialog"
import axios from 'axios';

function Header() {
  const user = JSON.parse(localStorage.getItem('user'));
  const [openDialog, setOpenDialog] = useState(false);

  const login = useGoogleLogin({
    onSuccess: (codeResp) => GetUserProfile(codeResp),
    onError: (error) => console.log(error)
  });

  const GetUserProfile = async (tokenInfo) => {
    axios.get(`https://www.googleapis.com/oauth2/v1/userinfo?access_token=${tokenInfo?.access_token}`, {
      headers: {
        Authorization: `Bearer ${tokenInfo?.access_token}`,
        Accept: 'Application/json'
      }
    }).then((resp) => {
      localStorage.setItem('user', JSON.stringify(resp.data));
      setOpenDialog(false);
      window.location.reload();
    });
  };

  return (
    <div className='p-3 shadow-sm flex justify-between items-center px-5'>
     <a href="/" className="flex items-center gap-2">
        <img src="/logo.svg" className="h-8 w-8" />
        <h1 className="text-xl font-bold text-gray-800">Travelify</h1>
        </a>
      <div>
        {user ? (
          <div className="flex items-center gap-4">
            <a href="/create-trip">
              <Button className="rounded-full bg-blue-600 text-white hover:bg-blue-700">
                + Create Trip
              </Button>
            </a>
            <a href="/my-trips">
              <Button variant="outline" className="rounded-full">
                My Trips
              </Button>
            </a>

            {/* Avatar Popover */}
            <Popover>
              <PopoverTrigger>
                <img
                  src={user?.picture}
                  alt="user"
                  className="h-10 w-10 rounded-full border-2 border-transparent hover:border-blue-500 cursor-pointer"
                />
              </PopoverTrigger>
              <PopoverContent className="w-40 p-2">
                <button
                  onClick={() => {
                    googleLogout();
                    localStorage.clear();
                    window.location.reload();
                  }}
                  className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-100 text-red-600 font-medium"
                >
                  Logout
                </button>
              </PopoverContent>
            </Popover>
          </div>
        ) : (
          <Button onClick={() => setOpenDialog(true)}>Sign In</Button>
        )}
      </div>

      {/* Google Login Dialog */}
      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogDescription>
              <img src="/logo.svg" className="mx-auto h-12" />
              <h2 className="font-bold text-lg mt-6 text-center">Sign In With Google</h2>
              <p className="text-center text-gray-500 mt-2">
                Sign in to the app with Google authentication securely
              </p>
              <Button
                onClick={login}
                className="w-full mt-5 flex gap-3 items-center justify-center"
              >
                <FcGoogle className="h-6 w-6" />
                Sign In With Google
              </Button>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default Header
