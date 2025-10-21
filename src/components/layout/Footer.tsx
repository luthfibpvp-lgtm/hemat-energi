"use client";

import React from 'react';
import { Facebook, Instagram, Twitter, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';

const Footer: React.FC = () => {
  return (
    <footer className="bg-green-leaf text-white py-8 mt-12">
      <div className="container mx-auto px-4 text-center">
        <div className="mb-6">
          <h3 className="text-2xl font-bold mb-2">GreenTech Solutions</h3>
          <p className="text-sm">Masa Depan Hijau Dimulai Dari Sini</p>
        </div>

        <div className="flex justify-center space-x-6 mb-6">
          <a href="#" className="hover:text-blue-sky transition-colors">
            <Facebook size={24} />
          </a>
          <a href="#" className="hover:text-blue-sky transition-colors">
            <Instagram size={24} />
          </a>
          <a href="#" className="hover:text-blue-sky transition-colors">
            <Twitter size={24} />
          </a>
          <a href="#" className="hover:text-blue-sky transition-colors">
            <Mail size={24} />
          </a>
        </div>

        <div className="text-sm mb-6">
          <p>Email: info@greentech.com</p>
          <p>Telepon: +62 812 3456 7890</p>
          <p>Alamat: Jl. Hijau Lestari No. 10, Jakarta</p>
        </div>

        <p className="text-xs opacity-75">&copy; {new Date().getFullYear()} GreenTech Solutions. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;