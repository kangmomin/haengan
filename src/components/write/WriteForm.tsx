"use client";

import { useState } from "react";
import { createWork } from "@/app/write/actions";
import Motif from "@/components/ui/Motif";
import styles from "./WriteForm.module.css";

export default function WriteForm() {
  const [type, setType] = useState<"POEM" | "PROSE">("POEM");
  const [allow, setAllow] = useState(true);

  return (
    <form action={createWork} className={styles.form}>
      <input type="hidden" name="type" value={type} />
      <input type="hidden" name="allowReviews" value={allow ? "true" : "false"} />

      <div className={styles.field}>
        <div className={styles.flabel}>형식</div>
        <div className={styles.pickline}>
          <div
            className={`${styles.pickcard} ${type === "POEM" ? styles.on : ""}`}
            onClick={() => setType("POEM")}
          >
            <Motif name="poem" className={styles.pm} />
            <span className={styles.pt}>시</span>
          </div>
          <div
            className={`${styles.pickcard} ${type === "PROSE" ? styles.on : ""}`}
            onClick={() => setType("PROSE")}
          >
            <Motif name="prose" className={styles.pm} />
            <span className={styles.pt}>산문</span>
          </div>
        </div>
      </div>

      <div className={styles.field}>
        <input className={styles.lineput} name="title" placeholder="제목" />
      </div>

      <div className={styles.field}>
        <div className={styles.flabel}>본문</div>
        <textarea
          className={styles.manuscript}
          name="body"
          placeholder="이곳에 한 자 한 자 옮겨 적습니다."
          required
        />
      </div>

      <div className={styles.field}>
        <input className={styles.subput} name="tags" placeholder="태그를 띄어쓰기로 ·  밤  이별  첫문장" />
      </div>

      <div className={styles.field}>
        <input
          className={styles.subput}
          name="critiqueRequest"
          placeholder="받고 싶은 합평 ·  예) 마지막 연의 여운이 자연스러운지"
        />
      </div>

      <div className={styles.quietRow}>
        <div>
          <div className={styles.ql}>독자 합평 받기</div>
          <div className={styles.qd}>다른 독자가 이 글에 합평을 남길 수 있습니다</div>
        </div>
        <div
          className={`${styles.switch} ${allow ? styles.switchOn : ""}`}
          onClick={() => setAllow((v) => !v)}
          role="switch"
          aria-checked={allow}
        />
      </div>

      <div className={styles.actions}>
        <button className={styles.submit} type="submit">
          합평실에 올리기
        </button>
      </div>
    </form>
  );
}
