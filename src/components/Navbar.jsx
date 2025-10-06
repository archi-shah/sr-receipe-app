import React from 'react';
import { FaBowlFood } from 'react-icons/fa6';
import { Link } from 'react-router';

export default function Navbar() {
  return (
    <nav className="relative bg-amber-50 shadow-md border-b border-amber-200">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="relative flex h-16 items-center justify-between">
          {/* Mobile menu button */}
          <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
            <button
              type="button"
              command="--toggle"
              commandfor="mobile-menu"
              className="inline-flex items-center justify-center rounded-md p-2 text-amber-600 hover:bg-amber-200 hover:text-amber-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
              aria-label="Toggle mobile menu"
            >
              <span className="sr-only">Open main menu</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-6 w-6 block"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-6 w-6 hidden"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Logo and desktop nav */}
          <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
            <div className="flex shrink-0 items-center text-amber-700">
              <FaBowlFood className="h-8 w-8" />
            </div>

            <div className="hidden sm:ml-10 sm:flex sm:space-x-10">
              <Link
                to="/Cuisines"
                aria-current="page"
                className="rounded-md px-5 py-3 text-base font-semibold text-amber-900 hover:bg-amber-300 hover:text-amber-900 transition"
              >
                Cuisines
              </Link>

              <Link
                to="/Receipes"
                className="rounded-md px-5 py-3 text-base font-semibold text-amber-900 hover:bg-amber-300 hover:text-amber-900 transition"
              >
                All Recipes
              </Link>

              <Link
                to="/Meals/Breakfast"
                className="rounded-md px-5 py-3 text-base font-semibold text-amber-900 hover:bg-amber-300 hover:text-amber-900 transition"
              >
                Breakfast
              </Link>

              <Link
                to="/Meals/Lunch"
                className="rounded-md px-5 py-3 text-base font-semibold text-amber-900 hover:bg-amber-300 hover:text-amber-900 transition"
              >
                Lunch
              </Link>

              <Link
                to="/Meals/Dinner"
                className="rounded-md px-5 py-3 text-base font-semibold text-amber-900 hover:bg-amber-300 hover:text-amber-900 transition"
              >
                Dinner
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu panel */}
      <el-disclosure id="mobile-menu" hidden className="block sm:hidden bg-amber-50 border-t border-amber-200">
        <div className="space-y-2 px-4 pt-4 pb-5">
          <Link
            to="/Cuisines"
            aria-current="page"
            className="block rounded-md px-4 py-3 text-lg font-semibold text-amber-900 hover:bg-amber-300 transition"
          >
            Cuisines
          </Link>

          <Link
            to="/Receipes"
            className="block rounded-md px-4 py-3 text-lg font-semibold text-amber-900 hover:bg-amber-300 transition"
          >
            All Recipes
          </Link>

          <Link
            to="/Meals/Breakfast"
            className="block rounded-md px-4 py-3 text-lg font-semibold text-amber-900 hover:bg-amber-300 transition"
          >
            Breakfast
          </Link>

          <Link
            to="/Meals/Lunch"
            className="block rounded-md px-4 py-3 text-lg font-semibold text-amber-900 hover:bg-amber-300 transition"
          >
            Lunch
          </Link>

          <Link
            to="/Meals/Dinner"
            className="block rounded-md px-4 py-3 text-lg font-semibold text-amber-900 hover:bg-amber-300 transition"
          >
            Dinner
          </Link>
        </div>
      </el-disclosure>
    </nav>
  );
}
