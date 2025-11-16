"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

export default function Header({ tempUnit, windUnit, precipUnit, handleUnitsChange }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="header wrapper">
      <div className="header__content">

        <Link className="header__homelink" href="/">
          <Image
            className="header__logo"
            src="/assets/images/logo.svg"
            alt="Weather Now Home"
            width="197"
            height="40"
          />
        </Link>

        <div className="relative">
          {/* Toggle Dropdown */}
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2 bg-[#0e1325] text-white px-4 py-2 rounded-lg"
          >
            Units
            <Image
              src="/assets/images/icon-dropdown.svg"
              alt="dropdown"
              width={14}
              height={14}
              className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
            />
          </button>

          {open && (
            <div className="absolute right-0 mt-2 w-56 bg-[#10172b] text-white rounded-xl shadow-xl p-3 z-50">
              
              {/* Temperature */}
              <p className="text-xs text-gray-300 mb-1">Temperature</p>

              <div
                className="flex justify-between items-center p-2 hover:bg-[#1b2238] rounded-lg cursor-pointer"
                onClick={() => handleUnitsChange("temp", "C")}
              >
                Celsius (°C)
                {tempUnit === "C" && (
                  <Image src="/assets/images/icon-checkmark.svg" alt="" width={16} height={16} />
                )}
              </div>

              <div
                className="flex justify-between items-center p-2 hover:bg-[#1b2238] rounded-lg cursor-pointer"
                onClick={() => handleUnitsChange("temp", "F")}
              >
                Fahrenheit (°F)
                {tempUnit === "F" && (
                  <Image src="/assets/images/icon-checkmark.svg" alt="" width={16} height={16} />
                )}
              </div>

              {/* Wind */}
              <p className="text-xs text-gray-300 mt-3 mb-1">Wind Speed</p>

              <div
                className="flex justify-between items-center p-2 hover:bg-[#1b2238] rounded-lg cursor-pointer"
                onClick={() => handleUnitsChange("wind", "kmh")}
              >
                km/h
                {windUnit === "kmh" && (
                  <Image src="/assets/images/icon-checkmark.svg" alt="" width={16} height={16} />
                )}
              </div>

              <div
                className="flex justify-between items-center p-2 hover:bg-[#1b2238] rounded-lg cursor-pointer"
                onClick={() => handleUnitsChange("wind", "mph")}
              >
                mph
                {windUnit === "mph" && (
                  <Image src="/assets/images/icon-checkmark.svg" alt="" width={16} height={16} />
                )}
              </div>

              {/* Precipitation */}
              <p className="text-xs text-gray-300 mt-3 mb-1">Precipitation</p>

              <div
                className="flex justify-between items-center p-2 hover:bg-[#1b2238] rounded-lg cursor-pointer"
                onClick={() => handleUnitsChange("precip", "mm")}
              >
                Millimeters (mm)
                {precipUnit === "mm" && (
                  <Image src="/assets/images/icon-checkmark.svg" alt="" width={16} height={16} />
                )}
              </div>

              <div
                className="flex justify-between items-center p-2 hover:bg-[#1b2238] rounded-lg cursor-pointer"
                onClick={() => handleUnitsChange("precip", "inch")}
              >
                Inches (in)
                {precipUnit === "inch" && (
                  <Image src="/assets/images/icon-checkmark.svg" alt="" width={16} height={16} />
                )}
              </div>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}
