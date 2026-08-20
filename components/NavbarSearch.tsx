"use client";

import { useEffect, useRef, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { FaBoxOpen } from "react-icons/fa6";
import { MdCategory } from "react-icons/md";
import Image from "next/image";
import Link from "next/link";
import axiosInstance from "@/lib/axios";

interface SearchResult {
  id: string;
  type: "product" | "category";
  title: string;
  image?: string;
  url: string;
}

interface NavbarSearchProps {
  mobile?: boolean;
}

export default function NavbarSearch({ mobile = false }: NavbarSearchProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setResults([]);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setLoading(true);

        const { data } = await axiosInstance.get(
          `/search?q=${encodeURIComponent(query)}`,
        );

        setResults(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div ref={searchRef} className={mobile ? "relative w-full" : "relative"}>
      <div className="flex items-center gap-2 rounded-full border border-gray-700 bg-gray-800 px-4 py-2">
        <FiSearch className="text-gray-400" />

        <input
          type="text"
          placeholder="Search Website..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className={`bg-transparent text-sm outline-none placeholder:text-gray-400 ${
            mobile ? "w-full" : "w-48"
          }`}
        />
      </div>

      {query.trim() && (
        <div className="absolute left-0 right-0 mt-2 max-h-96 overflow-y-auto rounded-xl border border-gray-700 bg-gray-900 shadow-2xl">
          {loading && (
            <div className="p-4 text-center text-sm text-gray-400">
              Searching...
            </div>
          )}

          {!loading &&
            results.map((result) => (
              <Link
                key={`${result.type}-${result.id}`}
                href={result.url}
                onClick={() => {
                  setResults([]);
                  setQuery("");
                }}
                className="flex items-center gap-3 border-b border-gray-800 px-4 py-3 transition hover:bg-gray-800"
              >
                {result.type === "product" ? (
                  <>
                    <div className="relative h-12 w-12 overflow-hidden rounded-md bg-gray-700">
                      {result.image ? (
                        <Image
                          src={result.image}
                          alt={result.title}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <FaBoxOpen className="text-gray-400" />
                        </div>
                      )}
                    </div>

                    <div>
                      <p className="font-medium text-white">{result.title}</p>

                      <p className="text-xs text-gray-400">Product</p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex h-12 w-12 items-center justify-center rounded-md bg-gray-800">
                      <MdCategory className="text-xl text-yellow-500" />
                    </div>

                    <div>
                      <p className="font-medium text-white">{result.title}</p>

                      <p className="text-xs text-gray-400">Category</p>
                    </div>
                  </>
                )}
              </Link>
            ))}

          {!loading && query && results.length === 0 && (
            <div className="p-4 text-center text-sm text-gray-400">
              No results found.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
