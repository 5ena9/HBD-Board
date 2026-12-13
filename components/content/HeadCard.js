
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import dc from "@/lib/DataConfig";
import { ExternalLink, BookOpen, Github } from "lucide-react";
import React, { useState } from "react";

const HeadCard = () => {
  const router = useRouter();

  const [line1, setLine1] = useState("");
  const [line2, setLine2] = useState("");
  const [line3, setLine3] = useState("");

  return (
    <div className="headCard-container w-full mb-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">

      {/* 생일 배지 */}
      <div className="inline-block bg-yellow-100 text-yellow-800 rounded-full px-4 py-1 text-sm mb-8">
        🎂 HAPPY BIRTHDAY
      </div>

      {/* 제목 및 소개 */}
      <div className="mb-6">
        <h1 className="text-3xl md:text-4xl font-bold leading-tight">
          오늘의 주인공을 위한
          <br />
          세 줄의 생일 삼행시
        </h1>

        <p className="text-sm text-muted-foreground mt-4">
          {dc.headCard.content}
        </p>
      </div>

      {/* 삼행시 입력 부분 */}
      <div className="flex flex-col gap-5 p-6 bg-white dark:bg-card rounded-2xl border border-border shadow-sm">

        <div className="flex items-center gap-4">
          <span className="w-9 h-9 shrink-0 rounded-full bg-pink-100 text-pink-700 flex items-center justify-center font-bold">
            1
          </span>

          <input
            className="text-lg w-full bg-transparent outline-none"
            type="text"
            placeholder="첫 번째 줄"
            value={line1}
            onChange={(e) => setLine1(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-4">
          <span className="w-9 h-9 shrink-0 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
            2
          </span>

          <input
            className="text-lg w-full bg-transparent outline-none"
            type="text"
            placeholder="두 번째 줄"
            value={line2}
            onChange={(e) => setLine2(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-4">
          <span className="w-9 h-9 shrink-0 rounded-full bg-yellow-100 text-yellow-700 flex items-center justify-center font-bold">
            3
          </span>

          <input
            className="text-lg w-full bg-transparent outline-none"
            type="text"
            placeholder="세 번째 줄"
            value={line3}
            onChange={(e) => setLine3(e.target.value)}
          />
        </div>
      </div>

      {/* 편지 작성 및 보기 버튼 */}
      <div className="flex flex-wrap gap-3 pt-6">
        <Button
          onClick={() => router.push('/write')}
          className="rounded-full px-6 py-5 bg-pink-300 text-pink-950 hover:bg-pink-400 transition-all duration-500 hover:scale-105"
        >
          {dc.headCard.button1}
        </Button>

        <Button
          variant="outline"
          onClick={() => router.push('/letter')}
          className="rounded-full px-6 py-5"
        >
          {dc.headCard.button2}
        </Button>
      </div>

      {/* 기존 제작자 및 오픈소스 링크 */}
      <div className="flex flex-wrap items-center gap-6 mt-16 pt-6 border-t border-border">
        <div
          onClick={() => window.open("https://www.facebook.com/yun.khngn/", "_blank")}
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span className="text-sm tracking-wide">
            Created by @yun.khngn
          </span>
        </div>

        <div
          onClick={() => window.open("https://github.com/yunkhngn/online-guestbook", "_blank")}
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
        >
          <Github className="w-3.5 h-3.5" />
          <span className="text-sm tracking-wide">
            Open Source
          </span>
        </div>
      </div>

    </div>
  );
};

export default HeadCard;
