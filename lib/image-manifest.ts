/**
 * 自动生成 —— 不要手改。
 *   生成：node scripts/image-manifest.mjs   （已挂在 npm run prebuild）
 *
 * 用途见 scripts/image-manifest.mjs 顶部注释：
 * 给 next/image 提供真实宽高（消除图片加载前的 0 高度 = CLS）与 24px 模糊占位。
 * 没有条目 = 该图退化成现在的行为，不会报错。
 */

export type ImageMeta = {
  width: number;
  height: number;
  blurDataURL: string;
};

export const IMAGE_MANIFEST: Record<string, ImageMeta> = {
  "/apple-touch-icon.png": {
    "width": 180,
    "height": 180,
    "blurDataURL": "data:image/webp;base64,UklGRkQCAABXRUJQVlA4WAoAAAAQAAAAFwAAFwAAQUxQSBQBAAABkHNb27G52p+x7ek8sVPZtt0mna3ONivb7NzZtp10o+vc1Yv1TURMgGvwqA5Ll7WLRMYlLvYbmx2BZVwZMXtYcgSm6RfY5/7OxYRbXIPX6pYk72gRZjJmGJipWqeigxI/gQFmSOcSXWD2IBlIAol7SWkBW56BzACE9KhNwJw/kgABkk5E+SWu2Q9CyItOtfVLn/BVvnj0fk+Fnxt1IATS9KkuMLv9TZBAkq5MWd8zwOW3+ixhZqi+RrfmtPaL6rL3By+FZ9MzrLaP38S5/2urDYEE6OfhKJ/+b58ceosBhvfcxxw/1YBHCIPHu6N8Ei+/AQMDTI8O7oh2/sntnxJ8psm6YhcyoaTzvNVrVs9u1y7ONTRWUDggCgEAALAGAJ0BKhgAGAA+3WKqT6ilI6IoCqkQG4liALsDLBhgpnHjK1AN0r/WYMvz9Iv05u/i2GWEaQXN/Dfw74NAAP3PYEQ5p+SeZGrPUlKKgQ0V3sOP0uCaewg8FGQOAnDBm/oSRy4uCw6q8QdyEMl8jnnZtuQdliEqOB2tCMQwwWE+W3tuK67YQTEeG7Jjna8G4jzI3Anq7KyV0OP5Us3lKPPlGnyvlqcU+Np4kNU76VD/njeIrbGJy5UfQ+p+IJxE3fxUp/WS5XW2/Dln4ssMFTs/cOT0Y1gNRy18HFGFP+vtProeLeF1Jgu6v43/QnxJ+TJ/LlAtM4tkbl8hoXCVMtZq4du0YvloWAAA"
  },
  "/diagrams/api-swap-internal.png": {
    "width": 1200,
    "height": 860,
    "blurDataURL": "data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAAAwBACdASoYABIAPt1cqU6opKOiMBgIARAbiWkAw6wR9iUCC509w3oAkMAA/vA5zOaF2/m7HDmzWY2HH6GJ3TGO792fhLuqEbp7LG/iicYW/4ElRx4b5dtDl6t5apT9rAATEqRDfE5K5KAA"
  },
  "/diagrams/ark-architecture.png": {
    "width": 4480,
    "height": 2720,
    "blurDataURL": "data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAABQAwCdASoYAA8APt1cpkyopSOiMAgBEBuJZQC2yC0B3McLuAD+8QAUOuu6fkYY1XdvuQI6SULMktdNi4fVIRNLcq/5zD/wcCQpeyaw43uKymq4qYmAAA=="
  },
  "/diagrams/ark-sequence.png": {
    "width": 3680,
    "height": 2880,
    "blurDataURL": "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAABQAwCdASoYABMAPt1kqE+opaOiKAqpEBuJZwDMHBEcSr/HsAD+8uPBopJKyoqe8ojpQ8R93gaqFWWgAAA="
  },
  "/diagrams/cors-debugging.png": {
    "width": 1200,
    "height": 860,
    "blurDataURL": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAADQAwCdASoYABIAPt1orFCopaQiqAgBEBuJaQAAMWav7q1k74zjNQAA/u3XunxOxMUg5Ci1bwrWGOvkb+xyduksLkDLX1bSQcH53tB6jgAAAA=="
  },
  "/diagrams/data-driven-ui.png": {
    "width": 1200,
    "height": 820,
    "blurDataURL": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAADwAwCdASoYABEAPt1mp1AopaMiqAqpEBuJZwDO7BEUDhScxtyfPPAAAP7t2VpDCwNlsM8JTivUdsIEJAYjMYmtb0ibK5rzeUKnpW68DI0AAA=="
  },
  "/diagrams/deploy-naive-architecture.png": {
    "width": 1200,
    "height": 800,
    "blurDataURL": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAACwAwCdASoYABAAPt1cpkyopSOiMAgBEBuJaQAAW/BMbbEMcXvgAAD+8DskqASJyyigcBD0dsYE5QNgJEGyjU3eMdPSsf+oQAA="
  },
  "/diagrams/deploy-to-public.png": {
    "width": 1200,
    "height": 800,
    "blurDataURL": "data:image/webp;base64,UklGRngAAABXRUJQVlA4IGwAAAAwBACdASoYABAAPt1apkyopSOiMAgBEBuJZwDLLCIKEj/y+k8iTOTOUAAA/u3XsrHW9oFuEKxOzoIbooUEPhb1DfwLUHUfJwl2aOBsL693anGEH0O06h++8rF25SXxeN4yVtAjTwC+xF8AAAA="
  },
  "/diagrams/fastapi-handmade-vs-framework.png": {
    "width": 1200,
    "height": 840,
    "blurDataURL": "data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAADwAwCdASoYABEAPt1gqU4opaOiMBgIARAbiWcAAC4/TctuMVFVO9MAAP7v4w8THlpKl+adno6ExvcZuQo800tcwWg6lfvPYg74YuGzG0bwiTctldKOu/E19zQdzMcAAAA="
  },
  "/diagrams/frontend-three-layers.png": {
    "width": 1200,
    "height": 800,
    "blurDataURL": "data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAAAQBACdASoYABAAPt1apkyopSOiMAgBEBuJZACsEf/gPQgV5houzFRsAAD+7dwMSzmkM3qvm/BE/A5dhhMFwBDkNZpG/KsQ5qMPVgHPtRDDItfl9DRmcoIIrBpNWQXJ0fvzr44P5NyMc6WFXb1by5KfV5siIAAA"
  },
  "/diagrams/git-commit-pipeline.png": {
    "width": 1200,
    "height": 800,
    "blurDataURL": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAACQAwCdASoYABAAPt1apkyopSOiMAgBEBuJaQAAXK/zG55bCCkAAP7wOZhzjWsMx6QmqB4d3XjRycNKk/lSx+WsBAAAAA=="
  },
  "/diagrams/github-push-pull.png": {
    "width": 1200,
    "height": 800,
    "blurDataURL": "data:image/webp;base64,UklGRnIAAABXRUJQVlA4IGYAAADQAwCdASoYABAAPt1cpkyopSOiMAgBEBuJZwAAXlvuo9rCZ+V/sxgA/u/jDL/xN01wdtvvO78YP1MyQUuOjHL6JUu8sHicH5/U4Ysagwdb/4tVZgrz2rD2HKKN3w+fBDyALajWAAA="
  },
  "/diagrams/glue-coding-metaphor.webp": {
    "width": 1264,
    "height": 848,
    "blurDataURL": "data:image/webp;base64,UklGRn4AAABXRUJQVlA4IHIAAACQBACdASoYABEAPt1kqE2opiOiMBgIARAbiWcAy6WMHG+cwpmA1I7cUsGMHoAA/vNvdJLQxM1jQIUQbiVomGHqdH/tgJEb/qDhbmWlIN3Rb1R7IuBfMBS3dR//g8qNV+jmIJjmxP3hL+jioVx69ZiAAAA="
  },
  "/diagrams/how-the-internet-works.png": {
    "width": 1200,
    "height": 860,
    "blurDataURL": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAADQAgCdASoYABIAPt1orFEopaQiqAgBEBuJZwAAPaOgAP7wrECi73Yvrjy2fGXUI/mJB14tl7OWbFLhebtCabaPv1Q85y4g+3MAAA=="
  },
  "/diagrams/http-request-response.png": {
    "width": 1200,
    "height": 840,
    "blurDataURL": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAACwAwCdASoYABEAPt1orFEopaQiqAgBEBuJZwDOdBEl5b7wRVmcAAD+7+JvbDjvcz3bgI44BOQhdUA3nETMF3wKHa6TvgAA"
  },
  "/diagrams/js-modules-before-after.png": {
    "width": 1200,
    "height": 820,
    "blurDataURL": "data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAADwAwCdASoYABEAPt1kqE2opiOiMBgIARAbiWUAyRAQ68TyMFdOfrwAAP7ti0W9CseVREiYHzO3O6eI9zIXfpNsDKC+Q/f2b0K2nKyXOzne162vNe810jZFpjjTxdYN55+ih4KHQ7/YUAAA"
  },
  "/diagrams/nextjs-deploy-paths.png": {
    "width": 1200,
    "height": 880,
    "blurDataURL": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAABQAwCdASoYABIAPt1mp1AopaMiqAqpEBuJZwAALne1kgMUAAD+7+LvaH8VJr6rAW6DI+teMtTBsmOZyrCEqbemAyLHJ3NkPyEAAA=="
  },
  "/diagrams/nextjs-prerender.png": {
    "width": 1200,
    "height": 800,
    "blurDataURL": "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAACQAwCdASoYABAAPt1apkyopSOiMAgBEBuJZwDImCHgVzT0rdQAAP7wOcal5m7zTJMSGjaG1Tao7tQUm8/8W5kIAAA="
  },
  "/diagrams/p03-cli-setup-info.webp": {
    "width": 1264,
    "height": 848,
    "blurDataURL": "data:image/webp;base64,UklGRpoAAABXRUJQVlA4II4AAABwBACdASoYABEAPt1iq08opSQiKAqpEBuJZQDPoYwwcSx/e3yJ//ovTz2owAD+8i6Ymlnu5bDmMLx1ipx+4qzs9WywUuFgX/gYgprQKdkWjEAzbaAFtFwPKkEYcDp6q4zplfJu3caVDdOmuZnSstM+19PqNWo32/3smF3EUS0QD4dVF8yZk0+Gla/2gAAA"
  },
  "/diagrams/p06-first-project-info.webp": {
    "width": 1264,
    "height": 848,
    "blurDataURL": "data:image/webp;base64,UklGRqIAAABXRUJQVlA4IJYAAADwBACdASoYABEAPt1kqE+opaOmqAqpEBuJaQDPoywTlH+3DCPJxRzreS8FzP28mAAA/usci+uLYdrQeYfbf+Mb9vDdRjRPVrc8LSrdNoBPxX0Rrx7IWIx5ukOXQghNvkEcPD2XScR5yN6E/Ft8zeUX83stbKaXqij3GyzvH4yW4EBBN/Ipllc4Cz4W/ygM7UuoFILaAAA="
  },
  "/diagrams/path-absolute-vs-relative.png": {
    "width": 1200,
    "height": 1030,
    "blurDataURL": "data:image/webp;base64,UklGRmgAAABXRUJQVlA4IFwAAABwBACdASoYABUAPt1orVCopaQiqAgBEBuJaQAALtfzTuYCs1rlD+Jprga9kAD+7eGbYP6oMSdVGtf69AGRNUsqEBngdA4i2DflsI7rSfV/KgzYT6t39t3pm2wAAA=="
  },
  "/diagrams/pypi-lib-workflow.png": {
    "width": 1200,
    "height": 800,
    "blurDataURL": "data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAADQAwCdASoYABAAPt1cpkyopSOiMAgBEBuJaQAAXfEJxZ5TUHbGtIAA/u/i/2UCWbnkSJtOmeWAKGmmky+DTtL/LMS7tuVUy9OAFi/bsm5J2gvjbDjwzWNx0xaIo3c+zak85ffFJeAAAA=="
  },
  "/diagrams/python-venv-setup.png": {
    "width": 1200,
    "height": 860,
    "blurDataURL": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAABwAwCdASoYABIAPt1orVEopaQiqAgBEBuJaQDO7BELg1PFGAAA/vA5zNpBfVuJU70l7IvXnQNGEnn9w02erl11EEnCOanrUAAAAA=="
  },
  "/diagrams/react-component-tree.png": {
    "width": 1200,
    "height": 920,
    "blurDataURL": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAACQAwCdASoYABMAPt1orFEopaQjqAgBEBuJZwAALj+nzNcKYn+AAP7wOcS1V0mqw7AWBkGQrNK3DbqNcOH+SJzNa+VV2eAZ+thEKZN7tgOOAAAA"
  },
  "/diagrams/refactor-storage-two-steps.png": {
    "width": 1200,
    "height": 880,
    "blurDataURL": "data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAAAwAwCdASoYABIAPt1orFCopaQiqAgBEBuJaWtyWeAJzXGAAP7wwFnjHBazIUe8ZpUp9lG70KmO3GdE6J6GBYAA"
  },
  "/diagrams/server-ssh-nginx.png": {
    "width": 1200,
    "height": 840,
    "blurDataURL": "data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAAAQBACdASoYABEAPt1iqE4opaOiMBgIARAbiWcAAC7R38vd1ZdB7JSYAAD+7deyikg3CVxTNugNJOhmwuv1OvqCED0SLRt+VrQdogdxWvLJLscFIxnxDiRBKBgZCDoZ06V6CwubGNAAAA=="
  },
  "/diagrams/session-cookie-why-stateless.png": {
    "width": 1200,
    "height": 820,
    "blurDataURL": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAACwAwCdASoYABEAPt1orFCopaQiqAgBEBuJaQAALkeg+uvqV7ZHgAD+7+MPEx5aRHRSx1sMBEoUiZ2IZYvSPUHnKmFXGkAAAAA="
  },
  "/diagrams/sqlite-crud-injection.png": {
    "width": 1200,
    "height": 840,
    "blurDataURL": "data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAADwAwCdASoYABEAPt1gqU4opaOiMBgIARAbiWkAzYQRSe2qL8FMWTcAAP7wObPiu+Icj80Ck1jjSfxQT3jScN7IVwS4GUlU53capqyYjaY+qEAzkgo9ccuABBqFqveBDAA="
  },
  "/diagrams/terminal-commands-cheatsheet.png": {
    "width": 1200,
    "height": 920,
    "blurDataURL": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAADwAgCdASoYABMAPt1orVCopaQiqAgBEBuJZwAAPa2oAAD+8NNnZ8Vfhpe+uKemz+/xMokukzsU4T7jXygk7dTdIfZ8iOHvf4/Iy9fne5wUoQAA"
  },
  "/diagrams/vite-build-pipeline.png": {
    "width": 1200,
    "height": 820,
    "blurDataURL": "data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAAAwBACdASoYABEAPt1cqU6opKOiMBgIARAbiWcAznQREfUMLw3ze0IlaAAA/u3gvguDsFZLms65qKzTMGcqPDjOPV+uC58vVWvnmamAe95q6r7hn74ArAecaiZ+kMY7oqe40QAA"
  },
  "/diagrams/what-is-api.png": {
    "width": 1200,
    "height": 860,
    "blurDataURL": "data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAAAwBACdASoYABIAPt1eqU6opKOiMBgIARAbiWkAy6QREfyoAlWlFky5QAAA/vA5mFuOUCaXQyPiqGNW/EATc5EJMbaK/4bxYAe8Z/ieKBRovqqkdxdX7f/Go9uxqAAA"
  },
  "/favicon-32.png": {
    "width": 32,
    "height": 32,
    "blurDataURL": "data:image/webp;base64,UklGRvwCAABXRUJQVlA4WAoAAAAQAAAAFwAAFwAAQUxQSHABAAABkCvbtmlba6yDe59tv5cqsv0iO2Rs27atzDYzW5lte68xZrQPfiEiJsBlhU8WAC5/lOwzY1aHwvxQY+vrQ9261vT5oGAuTw0c3r1eGg7IxReb8/fFd/t3eRBQyucATHsRJJEfRlVZ2DyBTEgOM5pMsqDf/zeUyeLrXAsSKTMFnawAlxHFBn6ikaRE6lLxYj5DwdJbksxMEkU73zKDx6K3ESkTKTLwULkMKD9zVxDFzMF2N85Ua/DlSCSpGB+vrIOY830Pfw4kZaTC9zEDCjOhWtujDIGUyOj4iHltChBzKNP4WfRPZia9/RzuLGsMxEr3WPfpx1uTGXXgbqSv3RycA3rPevTndxBN4refjL7uytT/0p3dL2kmmgIZzj2sCDigx5+PPyVTRhNvLC2Acw4193y0KJBiCOHv/QNra8HFUbrRxWfv/0v69/bV6voTGiRcZvhabXtNWrBw/tjuXauWKgeXHT7hEwUF6YRPeMDFAVZQOCBmAQAAEAgAnQEqGAAYAD7dYqVPKKWjIigNURAbiWIArCDnhAHqc7x55M1HkS4IY746/o32AOZA9hoMYSUADGeWk1N9NKSBKfuhm9SYAAD9zYP03DJm5KdMkX9EOMCKMYxnmjwqdbUv99S6kqQzE1WZNgSKuEB8+QXDzxwwifMjahnTNZmn+g/EO+C+/+3VnWK+1D6jGFBDs9lvfsi3lDcMyY1HYhws8YJS8huHIBHW0L67/TNc2AXeAQpGkgaSVNBFhJ5BDTmgeot/hW7hI/O3hS01D1tgOdyixsLt5xBuKyxG6kdXqHb9l323z2yyHsmFgi9noQxCV2kR63EMpxAemPgUr2b+5EXDAmu7p9KunAVr+eDZiz+f/P/MrlI28XfRc7gUri9rK37fdgtz0n/Aqzbpr3nWYmBoTc5BJQRcEgPFZu//+26zs2FWfTT9c6HWBYyKN6rVUfvsXff81TAGUE5rrLcpjAAAAA=="
  },
  "/gallery/2026-08-22-ming-dynasty-hanfu-film.webp": {
    "width": 1088,
    "height": 1445,
    "blurDataURL": "data:image/webp;base64,UklGRrYAAABXRUJQVlA4IKoAAABwBQCdASoYACAAPtFWpkyoJKOiMAwBABoJZQDDNCHguP7OnAiabZ1KoB2OlZiKN8L93S0AAP7uhQfDZajo8MfAlxZIVfso6AfZH8dwxMnsaZSrkVEwXD4mGVESAo2+Twy6SlTm5foxGfHLiKCaMhaewokwJR/+XfmZ/Ghj+RLnJxPO4F1KagPph7HrxYMubaeCG/ZWHlppTmg1BsGtCMyTF236p00GaIAAAA=="
  },
  "/gallery/2026-08-22-paper-cut-wonderland.webp": {
    "width": 1254,
    "height": 1254,
    "blurDataURL": "data:image/webp;base64,UklGRgoBAABXRUJQVlA4IP4AAACQBQCdASoYABgAPt1mqlEopSOiqAgBEBuJQBfnMW5OaOPyKx3nk34vaPRo8mRfFIrKcJDkAADib3eHo28Y15L3xjN1VMeXa/jE/mxnV3Byh7jocdpbwmAyAQcoW/k+C+hZFio7M1F2ynWReUSa858VHUjghy6kz9uBdgT+Z8aExUk5JmHbOX2vavNp9LxiWWqVqRBNDKALEmabEcQlipGs9uhXCPqQhYZI94735eeTn/z4h3wg0lEkQ/R27ox2y35EH6iXxJY6VLo4cGmlaZXYYA6/kr4NNKtRQYAR05lCmcsqDlppyuWr94JHe8/PDOUBb0wkdkqy32EIEQAAAA=="
  },
  "/gallery/2026-08-22-selective-color-orange-sunglasses.webp": {
    "width": 1254,
    "height": 1254,
    "blurDataURL": "data:image/webp;base64,UklGRtoAAABXRUJQVlA4IM4AAACwBQCdASoYABgAPt1iqk8opaOiKAqpEBuJZwAD5UELWkC4lLDw8B6eLQW/kgkPPJTEAUbuxAAA/vEv84BjljYz49j5YOFQqLzC1wYxe9uHNNbuFrZh/tsFmXCd3X7dQj3defRQZug4bSOiiuI0tvZLmOnbhKzcP2+zSrDB+Sn7QJg1jbyiMasyRDk8lkEOHfovOCoeMo7OlEaoF3vniJK813DvDvQNPecCnU2tT4cXM1lIZjKfzmr5Nx2QYazYN52SANNPoZwzBFQhA1qAAA=="
  },
  "/gallery/2026-08-22-times-square-motion-blur.webp": {
    "width": 1088,
    "height": 1445,
    "blurDataURL": "data:image/webp;base64,UklGRoQBAABXRUJQVlA4IHgBAAAQCACdASoYACAAPt1ep0yopSOiMAgBEBuJbACdMuME0osaAc9VY9T0Ab0QMFM98ox6J+3egoKRj3Bqj5wOepFgV9W91E8iXG6AAP4z+lRVK98xyGITPJ+gp/tZ7rkNNMGXLmTEvuN0hPh4WGx0+2aIO3RTTEyeI4iyTuWhRPj0k8SLjroZvBGPfTBEqvmukCcsr+GvMeOpl3ynLqf6CWb69Od0K5QoKI14qB964h8q2+r/FfNX+VXOxfwR6W5ozh5+W6Ouw1i8Srml3vL/wkXKnOA9cY638ngAR6lCM3EiJNOwWVans6o0zEatcZnZLLliRheSGf17ZXPLPgHsby4m1N+VePbYdbQ4o8OHpdGACZkKwECEnjzt0an2bv7ze+vvKiW8DaTw6cPb1srcXeqbfwlO+K2zoksYCz3wJLRK5/IJmrT5bJIEeTz+96wwJ06gkWZSv1PyWlgfwwAPFbIK9iwFRh0zeV7dkErNRr4eacheAFEKiAAA"
  },
  "/gallery/2026-09-20-extreme-closeup-portrait.webp": {
    "width": 768,
    "height": 1376,
    "blurDataURL": "data:image/webp;base64,UklGRhQBAABXRUJQVlA4IAgBAAAQBwCdASoYACsAPt1mqk+opaOiKqgBEBuJYwDGQBYhubwaTEKfSel+1yTozrOVUmB2Or0yXg0sLPqmZ7TYP8TQAAD+8ZMn/WHrG+3c4yeM2G2SnR9BtCBsqZL1VP2Zq0avVnrncd5iklDu1N67CvTI8dr4+OMs8791lgIAq3P2QoulXXgMbvW+D/JdmK02Yrc2oPVYaMYfCWdb1d+fA83cv2kQF+k8L3OAXMXaMwJ9OtPhdUUnSRstZHneKxnsCT9W+nzlqe8BMebbyX1BidmR16NzsZlBSg/+Gp1VEt9/4GtPcLMBzUpwiNpRaQsOdsCavvQVhC46rgX6MgdSA7+WZYka0LkWAAA="
  },
  "/gallery/2026-10-09-automotive-film-infographic-style-reference-vehicle-coating.webp": {
    "width": 1086,
    "height": 1448,
    "blurDataURL": "data:image/webp;base64,UklGRlgBAABXRUJQVlA4IEwBAAAwBwCdASoYACAAPt1apUyopSOiMAgBEBuJYgDA/BmJ/ngDLKYAaVxnoYKzL5Fa6nLIGySyouURH8kQ88vsI1sxtoAA/f8rvWQX2tqfEjeQxu8V2RfZ6fyphYz+OQ4IyzQd2v5WIJRiVvk6P0oR9N5AMn77L0Ngt01Tiqy58gWDzlP2n7KLxGUntdl4k9pZhYIbOgs4llp7jIubVrMv6JxR7xH/GnYYqfPnsaOlM1KHXWAmxE8+jg6idsVP0rdXL/KQ+1Ja0NmpR1tFiIv9R+mNU/1xtpgdil8c0FcHks22XhPEOyCpKVO5J5B2f6cUuU9qxXsgEFPe+v4q2yLPONn1xtTRsNt8bvCjiuIef3WGmEW4RiDYnKbU4Gvp7Cy7kWI5O+ERoDrsnEDLw2p/r7RxyGG3ghthrSyl2U4oHtlrJi4CyjKlsQsodCQAAA=="
  },
  "/gallery/2026-10-09-automotive-film-infographic-style.webp": {
    "width": 1086,
    "height": 1448,
    "blurDataURL": "data:image/webp;base64,UklGRmQBAABXRUJQVlA4IFgBAAAQBwCdASoYACAAPt1apUyopSOiMAgBEBuJQBOmUGauIWtsA8ATQEqB7mUHD285UqUEP+XEcrGDppXB/Un2kS8qAAD+auoENmlveiB2iFN+1j8mEX1a23N3FTYechVxj69Ku9FzbiRuJluRWIQUN1MFQPEjQh/SrJ0+9YO5ma90Em3aSE5AIB3E0U36CUv9NCmfKJe6QtX+JZJgud5+dfCKbNUMQ3B+Oe7DHFUeXtHNezhJU3/rJC3iE6qNkcMDEZavX4HWePSPuL5qh5j3fKAHJutee85ds6LX1e02JbOhtS0qdBT883gqUtDyld07Dw3kEHqmHFBiEbpzBooz0E/kaoXYnRt6+XeWtsJf2h7dM3/0Sn/kBQIbBbY7Db7unTRs1AH9fwG6RNMLbQNWUa1Qu06R/HXxWm5VhuS8o8tZMzDD1jPAw9zPfuhKwHb43d5tzpYExpAAAA=="
  },
  "/gallery/2026-10-09-blue-haired-maid-closeup.webp": {
    "width": 1086,
    "height": 1448,
    "blurDataURL": "data:image/webp;base64,UklGRjABAABXRUJQVlA4ICQBAADQBQCdASoYACAAPt1iqk8opSOiKAqpEBuJQBdkJ3VKxt4Xg/CzsdVfuSM1tyW5s3GJWm1tGUnAAP7ql2OzsNtOr9bHtONBkUUmTlrnek06YzrkWthtO8qaF/NNgpUtQ0h/WnIJoR8o1W/PDl565739jd5UvlwejtwIX6R0Bv2lsChr7T+djrdC26f6z40/Tw4rLoLqfFzwAEafjA8LqcVmAe+DYLH3UTvL/kndcmIim1yOegCpIxhlGf00Fp4ByrncMfLzGO6Hx7eVBGRsKKkZaUt7PIPY4Qtv/eznVLJZrzfQvPHCUpCKdOg4LC3OkpWZ3mBopjgjgdpRksF+6d3ttkkg3LK5Oym4oWyasM75a7FGQ12VWi+1bQMBe9PXcB+HlgAA"
  },
  "/gallery/2026-10-09-blue-haired-maid-reference.png": {
    "width": 335,
    "height": 597,
    "blurDataURL": "data:image/webp;base64,UklGRiQBAABXRUJQVlA4IBgBAACwBgCdASoYACsAPt1ipk8opaMiKrgMARAbiWMAyy8sE5SMX5Uicd3/jAbNay+vMygMw2n0WlCfywmNNN8AAAD+9w4OOTr4C91sMxHol9T3BZ2bGP3loZDnvPdnFJZUJEuZZkdtem/1EeOh3ck+VptSi9m9WEiTa8be/pzqizirL2mppzusaJ71XTAPKeWzD1Zg4D4RiwZ4P1onhYlDrLNjto9Pg5qI6ttXS7ArkRUq5CcObuzIIDEBhX8mlJqbbCZk36WoHss5L9haSdAzAvCrlVo+XqIvJqHmVKCrC1YgTgBqndks7lfjZvfj+F5jmZA8TXHSMI552PDQ89JfI4sLAMf76M8U+8YIoT9AR6/uI3hcPIH5Z0AA"
  },
  "/gallery/2026-10-09-empress-cosplay-convention-portrait.webp": {
    "width": 941,
    "height": 1672,
    "blurDataURL": "data:image/webp;base64,UklGRoIBAABXRUJQVlA4IHYBAACQBwCdASoYACsAPt1mqlCopaOiqrgIARAbiUAVJPfWJncKfyqpAFn9XLD0KLZRWsul4WbY4kkobUhwJR45hQxWaqQ/ngAA+RInOymupPY4j0FtRgOis/hs/IU4Djx3OUsB8XcYoYh3WNqa3hlUH1musVvnJQxbxXvhXI6KNT8MSBS6oiaKBEtHO+CYTwsHNoX4B3Yu2IUGXoD64hagKoIIpwin1H/8CLmVy6ZxhlT9H1cwbIMw+KDXYp0wk9SB8LAUXXYObpTQ8gjvLhIdFbVlIJ4tBBaIgFqXXe8nNaJ6TbhhlFCny9AXuHKSdB0SJ1640xU11glnLHLk8ae9ZbMiERJ34rNWYoFcqQVsCaAGbXzpjlPt9ydchn0F4TyROzAsDY/EPN+mWod2sI0NMF0Yxp+QPMgviQxe8n2EgN+B+l/Xng+FVvt3RlcfQfhUmrFStkAkidVexSHyKao+BHTZjgQXLqro8uTGyUGmdP2xQIUkjiqQAA=="
  },
  "/gallery/2026-10-09-ev-suv-wheel-replacement-original-vehicle.webp": {
    "width": 1440,
    "height": 1080,
    "blurDataURL": "data:image/webp;base64,UklGRqQAAABXRUJQVlA4IJgAAACwBACdASoYABIAPt1iq08opaQiKAqpEBuJZwC2yBEkXWdAdXov52BS08HiIjfoAP3jWvOiMtHGqLbiNP5pdwn+gxowqtVlqqkwcdm2t1T8GF/YGtcy2vPOJs7J+gPj2svjwL8w6k2nhplIhw++nKRdHzihJCin8Y/nN3YWnJZ6eeE6ovritkFPgwaUpGEZYxGuEBJZCwAAAA=="
  },
  "/gallery/2026-10-09-ev-suv-wheel-replacement-wheel-reference.webp": {
    "width": 1440,
    "height": 1080,
    "blurDataURL": "data:image/webp;base64,UklGRrYAAABXRUJQVlA4IKoAAABQBQCdASoYABIAPt1mq1EopSOiqAgBEBuJZwAFEz7wB/s0Qrp5cpn1Y0DvsqJZdnp5Y8AA/vV4/vVP8+f0+3TBcg/7lM8XBUjAgmaiz0POHPre2sgi3JyyuBvFAKMdjq568RZqzxEGBX9A3bQ7yhopP1U+uW2/P++AjIuBo5rzih3Lc2Vyv1Ho6yndkrvCCPAkFmm8Do4Wbqlm+GcnQRTUyd0+/dKRWAAAAA=="
  },
  "/gallery/2026-10-09-ev-suv-wheel-replacement.webp": {
    "width": 1448,
    "height": 1086,
    "blurDataURL": "data:image/webp;base64,UklGRrAAAABXRUJQVlA4IKQAAADwBACdASoYABIAPt1iq08opaOiKAqpEBuJZQCuHYyAZDhp8gnPhygqz2hUqR9uO6AA4DQWvcTcGml5+j2rQ42AvTPesaVjmQDkCUvveLVmaGZxDz1OhKPDapjSW3fBeUDirNOmaPi383gX3JTVq/UlomZOWDUwRBBsh8mv1qEmkymiHtsnBWFfVlMqwiptmov5VBvaxTav/YbtOldtOTqsgDAAAA=="
  },
  "/gallery/2026-10-09-korean-indoor-natural-light-portrait.webp": {
    "width": 941,
    "height": 1672,
    "blurDataURL": "data:image/webp;base64,UklGRiQBAABXRUJQVlA4IBgBAADQBgCdASoYACsAPt1ep00opSOiKrgN+RAbiUAXZf/gO+s7WxRl97RCysoO1S5e3IrLrrdt5WMp435ADDcm/dwA/pZS1fSh5OJQzurpVaVR0ZElRpDS0/b9rYQA2l5ODGkFjGdXt/BiZz/JD5f7/SOxuDeliZwCA42DriVxWOIAmsPU1CN7uAf3O59hydToj9+fuLdBq0DGvaBxqhbpZCwSBjRVBg8mmLPm5VFIsQPc6gTsTmTsBMAQmLpCFc+SxFA2Vlhk0AjCvpTBM6xVsRWakedPcpO5Dn/O9w0kw/hdzFEGkYU+iEBnC+E/yUQTN7Y1Gkd6IpEyYLs2XRb2gmllW0NSl8SNWZQAtYJ98aGSwCNyL4enogAA"
  },
  "/gallery/2026-10-09-logo-removal-local-inpainting-reference-1.webp": {
    "width": 1536,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRqgAAABXRUJQVlA4IJwAAAAwBACdASoYABAAPt1apkyopSOiMAgBEBuJaQAD5mINeOYK7sxn1vU6GOgA/u/IRcScNiasLgqxLh4kWPc8DTlQ9Y6NEkapPb2WYnxLH7FKyS5Dz5K4F4KYKHisqqr2/QNTS6Ss8ic1OOjxHt/54qviYmvp31oO9aGRG2ynoVYLfOznyhDRS8GxHPrbclG/qcniseVlig/oV86nAAA="
  },
  "/gallery/2026-10-09-logo-removal-local-inpainting-reference-2.webp": {
    "width": 2048,
    "height": 1365,
    "blurDataURL": "data:image/webp;base64,UklGRqQAAABXRUJQVlA4IJgAAABwBACdASoYABAAPt1apkyopSOiMAgBEBuJZwAD40oOBPujh/DhxpDoudxrAAD+78lX/8NKtqy7RZWVq5wUKSvM7gkxMKtmxFn8mnXsyeiIfOdJ2PpaSd60WhNALCr5LnLQagEv8+SK+fzbADbutS37DzCm6R6thxl3vU/YnrPOu8/rfmozC5NufAzc28IpkuvIjPc9zxIoAA=="
  },
  "/gallery/2026-10-09-logo-removal-local-inpainting.webp": {
    "width": 2048,
    "height": 1365,
    "blurDataURL": "data:image/webp;base64,UklGRpoAAABXRUJQVlA4II4AAABwBACdASoYABAAPt1ep00opSOiMAgBEBuJZwAAXokOWOqxqo88eN/ODMouAAD+yrMu7CU4cS9L/HyBPynQZlkqnxKOfV6KZyjGSs2ZxiGGax1mzqzL/v0v1gQtuybbrARWOzb1dpK8j4BYxYS/eYe49n01uj3Gajzr0Ltlam4WFOWJ9vX7WOZSjgH4AAAA"
  },
  "/gallery/2026-10-09-porsche-red-wrap-preview-color-reference.webp": {
    "width": 1212,
    "height": 1616,
    "blurDataURL": "data:image/webp;base64,UklGRu4AAABXRUJQVlA4WAoAAAAQAAAAFwAAHwAAQUxQSB0AAAABFyAQSPJHXGaNiAgHIgESTnLSnUbtEf1PJ1OcAABWUDggqgAAANAEAJ0BKhgAIAA+3WSnUCiloyKoCqkQG4lkAL5LLAB3lSWOXVGxN6dVXnybyiwAAP68gFFOeHbZH7YFOGEjirSwidpCakwo+TJuS6u4DcEd/JSrHh5RJyajXaVU/PtX8Sgt6219tik5QUh8Q0rlTkjYjru4BgbvKTvU3HOQUCwCzkvCRp3Qc8c22FuXLmNwRxC5uJnVlQsgha6rANW/dMLX9qRrLY3PYAAA"
  },
  "/gallery/2026-10-09-porsche-red-wrap-preview.webp": {
    "width": 1320,
    "height": 1147,
    "blurDataURL": "data:image/webp;base64,UklGRqIAAABXRUJQVlA4IJYAAADwBACdASoYABUAPt1ip06opaMiKA1REBuJZADGfBENSpZLFzJlk7ob1whRQmv3cAAA/uleoDprj/utSFEE+dw3DmkPSf4EuChszXmQAA5XoOfYWB1QNgvD7LSFcSwW4CDomj/qYQcDKQlCmNOnOlkWLkGm51tnw4X/lAhShL8Ie+bHE/NkndGcgUA4J0McveNGcIMAAAA="
  },
  "/gallery/2026-10-09-tengwang-pavilion-morning-poster-brand.webp": {
    "width": 2048,
    "height": 359,
    "blurDataURL": "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAACQAwCdASoYAAUAPt1cpkyopSOiMAgBEBuJYwC7ACHnn/vm3QroAP7s4NhhYp4+JnUEz8F7+j8WlEMdV/fUuKdwbJEDa9E9ZBksBROi3taAEWHG4AA="
  },
  "/gallery/2026-10-09-tengwang-pavilion-morning-poster-qr-1.webp": {
    "width": 174,
    "height": 126,
    "blurDataURL": "data:image/webp;base64,UklGRogAAABXRUJQVlA4IHwAAADQAwCdASoYABIAPt1mq1EopSOiqAgBEBuJZwC/7Yr6cLUtfE+gHmgA/u/RUd3yN7bD+RRbjLekWrSzEMGXb21c5Fuicd4opr7syW+wVNonwW9aTkburVo2dYFKPIottS9ssRgG/U/9oosBL0dk70nUPwTV6ACrOC0LAAAA"
  },
  "/gallery/2026-10-09-tengwang-pavilion-morning-poster-qr-2.webp": {
    "width": 258,
    "height": 258,
    "blurDataURL": "data:image/webp;base64,UklGRlIBAABXRUJQVlA4IEYBAADwBgCdASoYABgAPt1mqlEopSOiqAgBEBuJaQDPp3gLabYrcgQyPxL/THsABWs1TuhnXQIK3/NVxify9EH+XuWAAP7YZ+1Tdrk7Yeh4gsXB7ZxiDvaHXJ9pCDCbmVicfiOtjrKAJXq+S/BXeW64E3xwXR9WBrDZtHzm2gWBPFe5Fx1PeURWVwwXJfIGXlWOt/Aqyr/rbvWwdjpn67SUYbPR/SQAC+qTgASB48mtvyELKmzKu6OlLA2uGznYNJzpN3wi7iBiLYvSHHQaN8S97GQD2tR/P/JHBwRWePw2DlO+ZiGAjQvurxJ4R+syD8xe0N/P6xZCw7ElT6/r1AUfACWn4/V3tDRPY73nYngdiW4LprtZ+zZ6efJYpdjA5G5U4MaxSPTFVn+v52VqNMfkoB2xmzg75ZPMa4Ufdgq7HvuAn3q/oAAAAA=="
  },
  "/gallery/2026-10-09-tengwang-pavilion-morning-poster-vehicle.webp": {
    "width": 259,
    "height": 194,
    "blurDataURL": "data:image/webp;base64,UklGRpoAAABXRUJQVlA4II4AAABwBACdASoYABIAPt1eqU4opKOiMBgIARAbiWkAA+RRBv/MGOSpyNNtILX3AAD+9MuRg9Dh80jhh5P8rcR5TDe/d6riF0nZ9vXvk92Xo6AeHoZpCALq92bY96tYFcnytZNzR9246TZnIvjniltepW/cWDFUl7/n6E+NyI8FA6X0Lh5Y4rWVIZIv+W40GAAA"
  },
  "/gallery/2026-10-09-tengwang-pavilion-morning-poster.webp": {
    "width": 941,
    "height": 1672,
    "blurDataURL": "data:image/webp;base64,UklGRnQBAABXRUJQVlA4IGgBAABQBwCdASoYACsAPt1orVEopaQipWmZEBuJagCdM0KEetZ/vm6BjL5DwCbMSTdRmFDNz4h7yDkVoYyt00Eh+KB1uLtEAOGkL1JLByUA/gREabmyjOSIG3ukTcu+ZJHSvuq00EzHiJrXK9QbSFheC6NNI8drxbW5N9imY6etFrMnqnNDUD4icl6r09vcAHVbEd9ga6Kp1GJGa0mCSNMiR6j/Jhg4mLR6exM0tR3Nd1O6zZ0vK65FrneAfRjsmOjqa/yNcb5fpCBGmxZOtCGINAiAXkX2+uKRlvc330CESxQ450yFj3jy9bUqv488NR8JmI8kL4V6ivlYdirdsDeUgCOI0QsVJM9mvkAHuFEEbQr2iyZioJDxwaq5+0rwAoYwRC+Kuc4ewveLZCRGugFiA/nJnOF/cOZoxpZwlK6VtmEz6+1EcXv7oQzANKmD0hgtIWwyvQx9HfwvD4JZnwfQ1EOjdg2/iXAAAAA="
  },
  "/gallery/2026-10-09-underbody-protection-white-background-original.webp": {
    "width": 1920,
    "height": 1080,
    "blurDataURL": "data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAAAQBACdASoYAA4APt1cpkyopSOiMAgBEBuJZwDE2CHez63rwuKA97EgAAD33CNAeLFVCsY41+RA+DOAnltgaVR5GiwDbmvUcVdD3R9f76l/rhjqEbBnBzZmuOyOEwGB8I0CHipl2uRKSph2ne9phSgjOu+XccbdBo1JVjW0NolKiyr7I7Xst8OAAAA="
  },
  "/gallery/2026-10-09-underbody-protection-white-background.webp": {
    "width": 1448,
    "height": 1086,
    "blurDataURL": "data:image/webp;base64,UklGRp4AAABXRUJQVlA4IJIAAAAwBACdASoYABIAPt1aqE6opKOiMBgIARAbiWkAA+YxAxnc/0me0Qo6wAAA/vOanAt/p3dRXsFr7fxNKI3Y/N343h0jCEoWfhClqhiFbM9TS+ePYawncnKbJxGNZEcmCOl529P8xka80G1P6ofsfGmdgFlJ/lyCGStSaqfqdQbHjM2dUsJQOgjRAcxr3Bz80gAAAA=="
  },
  "/gallery/2026-10-09-xiaomi-su7-laser-sea-blue-wrap-preview-original-vehicle.webp": {
    "width": 547,
    "height": 365,
    "blurDataURL": "data:image/webp;base64,UklGRqgAAABXRUJQVlA4IJwAAABwBACdASoYABEAPt1irE8opaQjKAqpEBuJZwCsAAui3+J/p4yiePTkexDrwAD9h3X7KYKPNQKrUgLqMYAyVjLVzUuJztnPrkYh+fgP+Prw3DfH2dg+XxnCF3k3A8t3uWV5+XfUhVUxhD9MiHp5pHlIV/T3wl5avQTlvBTQ8J2+FP3DVZzmFRrM1JD4IU8TXJKMTV+qkjQ1QFsIAAA="
  },
  "/gallery/2026-10-09-xiaomi-su7-laser-sea-blue-wrap-preview-swatch.webp": {
    "width": 864,
    "height": 1536,
    "blurDataURL": "data:image/webp;base64,UklGRqgAAABXRUJQVlA4IJwAAADwBQCdASoYACsAPt1ep06opKMiKrgMARAbiWMAyJgISUbbohNsQrAu5jpHhaCUjpLvUV9dH3XgAAD+QgakJt0mlJDZJbNb6ePJ3zEhMilm2EbDYngFt9Iyaf+8NaSUDqhte9JuUgKdi/IhfWstARJExQf2U3dgRn7RAmsVSOyiCLJhhRU4sFDzqVpb2yc4BVE+4BigV4TSYu8OAAA="
  },
  "/gallery/2026-10-09-xiaomi-su7-laser-sea-blue-wrap-preview.webp": {
    "width": 1536,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRqgAAABXRUJQVlA4IJwAAABQBACdASoYABAAPt1apkyopSOiMAgBEBuJYwC7MjcAkxzfwuc685EJyceAAP2S45y1vuM8xfgLkjG8bIoZhvLZE/px1OW9IBDwGqvU0Y7TcTMNp8zG+APOiGmAq6GrF/3mTIbkB4KZnv8BQqOQRTfpEHOMBN9qN146bMsm5CQiEN6MfDiYlqNPZqXQYqkMSrKUZpxBdTBX8BFQAAA="
  },
  "/gallery/2026-10-09-xiaopeng-m03-underbody-protection-car.webp": {
    "width": 299,
    "height": 168,
    "blurDataURL": "data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAAAwBACdASoYAA4APt1gp00opaOiMAgBEBuJZwAD45IOAOn7MSZetWIwgAAA/vTL+kDMeV1I5rwR1D3R0JOrC94H2H9cWkBarVb194z3L24MJorBv9UHR28nKf/r8dC3tXSnWOAA"
  },
  "/gallery/2026-10-09-xiaopeng-m03-underbody-protection-logo.webp": {
    "width": 386,
    "height": 118,
    "blurDataURL": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAABQAwCdASoYAAgAPt1cp0yopSOiMAgBEBuJaQDE2BYFnRt3AACrOG9mMCuUMCqrUStf3tk27DpDRPWBPq6ToEWD7J4sYXOowvlGR5ugAAA="
  },
  "/gallery/2026-10-09-xiaopeng-m03-underbody-protection-parts.webp": {
    "width": 768,
    "height": 1378,
    "blurDataURL": "data:image/webp;base64,UklGRi4BAABXRUJQVlA4ICIBAADQBwCdASoYACwAPtVapUyoJSOiMBqtUQAaiWcAVIX/6mfkhoZJ8bTeNHN/1kE0RdUp8I60PdlkMoZdWMoJhhvlnYxodjG+gAD+7XWrdXcCGNEsK9bEbcI8h7xAimPYxrbV6D/JVQuEDIZDG9QlDPeNuXxnjRg6ixPsk8sQNiov+94Oy011SUyhOjngWwGp9YFLJO+CM0ftJPDwEY+GiVpgzhNKNhbT67RigLS0YVIezfsP/TQP1fW6qQVc1AmaBIVyAQ3SaaWIt73aQ2tb//Q2ClqsxEOTW611SBTG95pJvfvY3Z/XE8QDqDNkiavu8TBJf/QkZyCryS09tiQV659DiDU4e6mtR3YkFR6azEGRAl83WEIiYC9GJgZDKWXergAAAA=="
  },
  "/gallery/2026-10-09-xiaopeng-m03-underbody-protection.webp": {
    "width": 1254,
    "height": 1254,
    "blurDataURL": "data:image/webp;base64,UklGRjQBAABXRUJQVlA4ICgBAADwBQCdASoYABgAPt1mq1EopSOiqAgBEBuJYwCsAywTkwX8eMW18g8XvnBflpYc2Nn+jqnzWQKfIAD+4leaBBe/KH4UQmsXuGikcl3npsPd/ADPc+yl/k81mZCCGZ/BBAXFlp2M/NvipFWQZKN1ZNDW6QSSeIPQqs+hkOoBXdih7CB5mC7m0oObL+t7lNx1qDG6c9McuEG0jmgHrDMR5YoOZNfFobXyU8to6eli4kMByb68jCU/vQQauymUEhwwaImaihDzthUJNNZ/nvkjyo6H/Q/kvc19TUw1XShAD+7CswM0Qj1R7W2Jv5wdNO8cKiPyTU/of1jEkFLIK3irM7U3/DXEcm5d2HTOdPnNtKazh+y00iChPj6CD7ICRim8eqHG6rmsIwAAAA=="
  },
  "/gallery/2026-10-10-douyin-window-film-singing-cover-source.webp": {
    "width": 891,
    "height": 1296,
    "blurDataURL": "data:image/webp;base64,UklGRjgBAABXRUJQVlA4ICwBAADwBgCdASoYACMAPt1krFAopSQipWsxEBuJQBftckAuaU1HvFbsnP+bE0E9ud8g2qwkT93bgvtcGG4nBPaPi/mwAP7gCfEK7I5Y1YBS04mEMfWO3DrEepjr6/8x26fuEXGnW9FOGhti390z5LNjj0Z1RM9N5PsyJgrgTWMBdmynwaJCUPFmu4mtpcFHLIozodo35ffHnjmqg60GZ4CA39PEs56CFe7nFPakOxaUx8BxHgWnYtcvjVH0UcDtY9DrFaq+xet1cK7UwKCA6QOFWFAA7FjmAc7Ra/9ZDaOd+DWuDDdCMSB/sUrKY8PdwI6nwevNcBKRrgMbF1zZHe0tXNqkAB0492dBtx3yslRR0sEoszMb8acdxrJ1WdGEakvqtH7HMUsUIQZuQnA14AA="
  },
  "/gallery/2026-10-10-douyin-window-film-singing-cover.webp": {
    "width": 1086,
    "height": 1448,
    "blurDataURL": "data:image/webp;base64,UklGRrYBAABXRUJQVlA4IKoBAABQCACdASoYACAAPt1cpUyopSOiMAgBEBuJbAC1CNmwAby1PgcYJoCVBDPPG/RM9QAOshPElyPkngVYm2Dem1r6vOMMxeb3zfXAdeAA/q2dacGD4RU/bPtW6oDqAeRLNTCtupdn2dIfWszgRjcwOK06CRAvLobocUbAAtvmzItsX2j7XdbsD7pN2aVpMOCdU6sAwjj58s3aCqPlQn4PFzG0s1Sw3ngFbgTtNeBQnALmqnPr2XKQDfIHZYu0/we/btUhCXibxw+J/Ee81XniL7udRx95jvPfbtPFl/DOEIyL5PAWpL3njE+dUkXWGc0RtuvA2ibXjirta+LkIesKyacNKLL1hX6KeKF07jVEhkfVc1Xf/Fv79OaZ1X6H3P3i/ACadYetPku5JbPARNa+kFL7sVsgiNiYpeTozWPM6dRaxgHgRwkSMh90/ey5PSrmL3HKu+cFmAJXXtxiIwMsKJYiWqeptqt6ZyA5yTcVlIvDiUD8K7S2mdQe+gXP7yoN8XXjTfkl33xsLekzfK/ScIVPusyxr7w3n00JgPiBWarszXan3juQ/30AAAA="
  },
  "/gallery/2026-10-10-lanhui-v1-au01-inner-brow-raised.webp": {
    "width": 1086,
    "height": 1448,
    "blurDataURL": "data:image/webp;base64,UklGRv4AAABXRUJQVlA4IPIAAADQBQCdASoYACAAPt1iq08opaQiKAqpEBuJZAC4PiAByimbf491DXOGzLomBQRnGrxeRDZrpAoAAP7zeVZd7xnhlPqRY4ff1+6yrPqdE6/Yqjg44EqQU8D3dOkbvr6ZalJqpDHiR1ugzPg1AsxnaGXMjdnm36LiBOaYNDa//lR9hEseMJH5gEvf3jvR8spxIyXjnfQdK8vnL7UAOYAIG5i266fkzfaR5XLhPJo1BUkmXwHaK64/4mvMu+8MxjZ4uqsp9L0szqsOEspZmjVRu8G8byYP5i+bL6dzEC78RQpY6lb+S1DtjbJ6fVXWOz6ZZAAAAA=="
  },
  "/gallery/2026-10-10-lanhui-v1-technician-headlamp-base.webp": {
    "width": 1122,
    "height": 1402,
    "blurDataURL": "data:image/webp;base64,UklGRu4AAABXRUJQVlA4IOIAAABwBQCdASoYAB4APt1eqU6opSOiMBgIARAbiWQAxNmLBVm2JvE+DqjiwqcbCqHvJ60IwPAAAP7xxOx04N4wxRHg4LHpH6z19oWal69OBFTFG186dx5Rs+3lu2cdz2OEpcdEM3UM7mCaj8upj59HL9kgMTFyjVNvKd6VNR/RauoavOTB+fqqqiIA+ZaXgO3G6z8I08ROrHVK3TcaGQOoV0+br8h/ru5JUUXgSSkPYDFCXkTaOA3Cmgrbu0c+8pwggXu48FPslhzAAzYtCWZgfgwQcW9iMzvKbbi2zEkIQdgSAAAA"
  },
  "/gallery/2026-10-10-ppf-xiaohui-character-reference.webp": {
    "width": 1086,
    "height": 1448,
    "blurDataURL": "data:image/webp;base64,UklGRv4AAABXRUJQVlA4IPIAAADQBQCdASoYACAAPt1iq08opaQiKAqpEBuJZAC4PiAByimbf491DXOGzLomBQRnGrxeRDZrpAoAAP7zeVZd7xnhlPqRY4ff1+6yrPqdE6/Yqjg44EqQU8D3dOkbvr6ZalJqpDHiR1ugzPg1AsxnaGXMjdnm36LiBOaYNDa//lR9hEseMJH5gEvf3jvR8spxIyXjnfQdK8vnL7UAOYAIG5i266fkzfaR5XLhPJo1BUkmXwHaK64/4mvMu+8MxjZ4uqsp9L0szqsOEspZmjVRu8G8byYP5i+bL6dzEC78RQpY6lb+S1DtjbJ6fVXWOz6ZZAAAAA=="
  },
  "/gallery/2026-10-10-ppf-xiaohui-img2-history-origin.webp": {
    "width": 1086,
    "height": 1448,
    "blurDataURL": "data:image/webp;base64,UklGRjwBAABXRUJQVlA4IDABAABwBgCdASoYACAAPt1cpUyopSOiMAgBEBuJYwAIFfYA9gYxtoJu1s87nyfqgXujbXBYTDuZHk6VGqOfM8AA/f0+spOcS1VOwlIUxsDxkKFNC1mNZ9DEYfTCpwXUSBKwCW77Y3e71c+xGpiNwiQw2ZLvaqoWA0r9yhRiGFr3M2JgX4IT6L5BMegCtTXtVhunqBlv7MhAO1VqrMn3JDJnlubRElBLnUaLlJOlrOPVymbmtXy9iysn4AwmHT6xA0CkQmYb3QOqaeM9uRrhn4deuRjL1hvDNQkzb32W8w1oz9Id2sPIFvvsYBqLbWJEOI8Mn1iDCtc+s840m4giWyruRnPP6lx3+CNfr6iH70Q8qK7jYWCvzaEjL6dson4B4cj1V1VqL8mWoR8MNbRDwsxdsAAA"
  },
  "/gallery/2026-10-10-ppf-xiaohui-img3-structure-principle.webp": {
    "width": 1086,
    "height": 1448,
    "blurDataURL": "data:image/webp;base64,UklGRlIBAABXRUJQVlA4IEYBAAAwBwCdASoYACAAPt1cpkyopSOiMAgBEBuJQBdmUGXYEv5+PTAFACOzmnSDv1iTGhY6RLz3RDvNoXvOaeHuCoavg/gA/slSUjpf+bg1wz195/rve5pbQlSovWktsm5hmtBuqYZOTMJmAdterJl8kDFwbc/Y1lKKi+EUEGRo6Ysm/fah9iDU5sKXk0TcTthAf/cnL4xgxAQZjqD9V7+LCV/7ulqiC1nxtEvAN2jB+Rk5JSrBPA2VW8n6+Cjgqju339S+3ImRCSK4GfmvkExfbwxndWyXbld5Wv51DqL89EjLq3HaCDLDF0BxZdhWPz3iO2WdiAtziscUSxE7VWlxaCpoLK0vWDYGfjF9O9bwCnI6OTXdJl6QBNa9opYIzujC4Ah0zzmj5cs+QMohuRnx3kNLtnZdbhChYtQpsix4MNm73SE/MIAAAA=="
  },
  "/gallery/2026-10-10-ppf-xiaohui-img4-comparison-decision.webp": {
    "width": 1086,
    "height": 1448,
    "blurDataURL": "data:image/webp;base64,UklGRnQBAABXRUJQVlA4IGgBAACQBwCdASoYACAAPt1apkyopSOiMAgBEBuJaACdMoM6LItz4umAby2vwVy3uSezDt4GdRGBrH8ctDEp6BAAqQMXiFPaWgAA/uHeLsegNzF0NCKG7ufpFSQ+hIVlSAxlPJRCZ/S+gnT+bdKaIddeoMdKwLnXs98wINZuV4Be3C8ry+wsFYc/LbQQ34pPD1wEYmNxAt8rTh6dqRmyquJ75dzPugFoqArMBCWW3XSwzD6fe8uF7sEZX/Fyn6/pg3/UXkqvykwRdlIEv8e6MXhaUdnb0/gw/z0clA9JuDj2b+X/ZgsEXUJwY8g/ZZLZlRe6VDkJcWbGrUZ6ro4ELgt2sMraE1nBQLy07z9TPxYMeaDHU48WZehzS0aBi/tmHwVL0G1zE08RqqB52KSeEldWsayOBXAAePaD2GH7VarWL6fdJURGS9kv7zalV7RgRqJMj+LhUP9+1sRU0NpXnXr6pTz9qgNq+rQAAAA="
  },
  "/gallery/2026-10-10-ppf-xiaohui-img5-faq-pitfalls.webp": {
    "width": 1086,
    "height": 1448,
    "blurDataURL": "data:image/webp;base64,UklGRlYBAABXRUJQVlA4IEoBAADwBgCdASoYACAAPtVYpEyoJSOiMAwBABqJQBOmYc5Rof7b/boDdmuYDLj7dTf425JUhNeBMlTCQ7OAWxQ8Sq7AAP63nhr72Tgz2a6yNMPS1rUldvqJ+lbWwBkUMB+JycoaNa+nF84tS737GmoPajhYrI/EPdk3+er2QOvdpMehyoTxsJSl4HXesuzijLQ4M0iuP5uTXjmqNiB9rIPunEIQ+ik/BbsKVNbut8hGOoxXH/lpR3hfZd7RZX+s5y7JYLYbXaYAlrKqdu4Cc4bx7UTG1O4jDsJuJGhZN2bbu/Sd7k258AaSGRjTR+078NM9AFszwpNFb3usKa45cHzBxx4sKXkFuIIG924rytZJsY6bEYVpi/5YNPA+2MnwbS6sne1k/ybRPGh5fONu3KYHCLbgVEZR+e2oo40N0r9JQv63XPW8R/boJMOuAAA="
  },
  "/gallery/2026-10-10-ppf-xiaohui-mg1-cover-hook.webp": {
    "width": 1086,
    "height": 1448,
    "blurDataURL": "data:image/webp;base64,UklGRpABAABXRUJQVlA4IIQBAABQCACdASoYACAAPt1apUyopSOiMAgBEBuJbACdOUFUvinSAZirkgG8er8FaDLA0mrNIy/Wb/cOwDNvemkHdq6rE+5KzpY5RCaxnAAA/vOJxIOZLIh5n3L5jaOhjLAii5VhhF7FdyGB7hbu2l4VlkQiBtsUcXAC/En7vclqQod9eegucNhwkMsBj/sWxPURB3HsrUiqxLumzyLuy3qwpe4Jy+k1tC+ojFwY8xLF1nT8Y4rwhzBalgpEEFyRf0w0MyAU5v782ZHZd4R+lWLjSN1v2tyEvnESvum7UJWuXScUPawSLVUWnvmM94gKUQqbTKOxSfNS8ClJNMF1aR+Bhnr/4U9Nh+XGUWrCnjxp7kc+fyTSN+74d/BcPeTy3zWVKTvXpqPpojIFKmXpTQ9THcl1k6a266+YtWXiTH8utBbZn3+eMTdQ+9xbZlDyfLikVqfWzG9hQtRQDjRiFxeROr6Qjh9x4o8vjhuxDgC+vdfrY4OTKUReq+mlTQ+G1ssS+HIyiAAA"
  },
  "/gallery/2026-10-10-s03-six-gears-beat-a-wheel-upgrade.webp": {
    "width": 941,
    "height": 1672,
    "blurDataURL": "data:image/webp;base64,UklGRrgBAABXRUJQVlA4IKwBAABQCACdASoYACsAPt1gpE4opaMiKqwBEBuJagCdMv64KsccANNmzWIarfbIgrFhgo0U6IvZnJ4J+SscyyJuJ82DNQDJkzTaNxBbGEAA/uoxKJVpfVow7+n8odNfu8r0Yrj0jgdHQmte59Eqcc77BZU/CffBYytV422HOVYDkZQjUoO50H7F6mfAKsAnfKrMfxSoDrW3/J8QckHjgn1ldFYVvp8SdFX/hWCQd7/iDGmi4FI/HOIvLnlU7x75nywonuzMYewW8zI49DyYngUW2n7ISGfkXRPCSqMwQ1tIhgPO7nipF7VVNC6oQyUj7EojsOsc3aIffA+ktV5ixnSvHumnffnZ4FovzN7ZC0Vr8/EioGpMBdCagJOyEoUO2bXwwgWYKJuJlKSd9sFqMXLxLidrklmlwZTfXOkky+47LhvMPpaFg0+Azj97hEOaDYapw6Kk9HIwVfEGmwPI6eOcTpodFTezr8WtAvcWuCC36/rjn5WnhDDPj7s0Jq73N7PO8tvYTaOBFc0DPB9UdPLGLLZZ8lpNEOhJPIRKkIiEfIDbpjA/dTbrZG5ziAwAAA=="
  },
  "/gallery/2026-10-10-s03-six-gears-beat-b-underbody-protection.webp": {
    "width": 941,
    "height": 1672,
    "blurDataURL": "data:image/webp;base64,UklGRvQBAABXRUJQVlA4IOgBAABQCQCdASoYACsAPt1ip06opaMiKqoBEBuJZACdM2PIqCYqTz3lj/17QdhrMMCdJ2ziEYfigwxzKiGqIjogGImC6VpfaoyA4phHaSxJsvpz2sCGAAD+3dVusMjoA1+fk3/GRmZKNc/30oysdkDCl9V8ylobMvja4xZDgHJHdgNviNtY9HxfiSMyTNJEV710lx2S68nOF/Ddr1DyXkeS+dU1W+1Dr/W11zf3piElO0wfoj9Gju+bW/4B0ZBUqhjJLX1qL+g9O+rBfltI48pZzGJwTzmYUTrfuYW5Rd3LMtfz2kwY/7n4wQmptxEe/p5fG7y9yvd8qLXJUL2HWU5bMasDcTsHevudrps4f9C98soRt6q98IU+EOyX2uwN4vGN739/LkTfvy/dtZEwFt3nZQBK/q170V8ViQV9Ct7QdGCnwZhduYKZs1bIFUzNf9Otx+AE7uO6sl+9MGNMNLYfQsR/rOdzHar2xS5U9fRsh+AAI48cmQMmeDPt7pv+31+bqAhrPYxCNyxXmfJs5pOP6CX2aOCI7gdjHMyFJr82RXHjJXFKGmMoKNaYcJbsqgBFIbaAd/WYJ2nn59WpyC6vYJvS8y/nKn9P7CfGVGSjJ1mIpgFRIGyxDu3LWu0yIqZbchgQqbwPcRQAAA=="
  },
  "/gallery/2026-10-10-s03-six-gears-beat-c-power-step.webp": {
    "width": 941,
    "height": 1672,
    "blurDataURL": "data:image/webp;base64,UklGRpgBAABXRUJQVlA4IIwBAAAwCACdASoYACsAPt1epk6opKMiKqoBEBuJQBfPbq3YFa54DTYDtyzAdckVeM4zFwPl1eP79uubXltVzRu+E32FBFY77JFW/SmwQAD+8y/P3HM15JTE4oLVFns1HqlZlnsy3+TkPBONfHIiEsn6uANHUnqLcsLD9p0k+HlSF77jPbm86jzWNfR5Cu/NhzW98tpU8AzCRT65Luu5slbLwwWhEsIa+6QdKKJo8SZp+DIMFQHo9G5+Z9aVZwdbLFDuMMwpFDauzMsQdzixBOkSxLBNW7W6hh02IvI5ISFgj4i3xaLpGLkCPJYc2O8dcMn25SIIlpYQ8Jj9mE2wHnbPvVyRAi+RN98Jm6nGtTeyNMmK83STZ5VsMHfIvnWZa3RRdxb9jYqEG3yfolaQtKcceAtQgmj6MUDF0P/YeJGDUjn6EMgh1szdVYJw6s6qa1E+oat45flm9vHzIxgLOLdTJZeTD+gak6jSpC3QCuwSZSbbm5nalobHajMcioO+1RvmxBUzH92PM4Nqm2LL6AA="
  },
  "/gallery/2026-10-10-s03-six-gears-beat-d-window-film.webp": {
    "width": 941,
    "height": 1672,
    "blurDataURL": "data:image/webp;base64,UklGRmgBAABXRUJQVlA4IFwBAADQBwCdASoYACsAPt1Yqk4opKQiMBVaqRAbiWQAsSVA39aCAKEIDGVfFDFYkUJOtPGmEZUkvIF/7AmjFcjE38VJNnN/8RIoAAD+wHWy2HKiMdXrkdqvPCweG73s0iOYtWMC2K+gHnYD3mMkByMPWgRNRKl3B3uw/q6KRwOOQ1NRgG6vstEoG3ozbhC+fkj2owv5+KXxTn/RUy3W3BqfF+taUsM17txgM/KejCetLb2yCbRH5ZHDyFntjdef39Wq7A1hWsZBTWK6vD4vPfA75pnJ7r3iCWZjxryrsnCeeqRJ/aUcEiuqFjt7UG9UqmzMbV5yDvA0Ti7AIUJqJq6SwsiJkBZeVTOSUtUmyxj3sRzbX9GFZJX3bA+AgHW8fugvcbIx2LMeYZbNaRZsDc0xkSMZ1fkEy/MBWcl7eGXX/sRxcsk2sVkk9PIsblce6i1gDXISnueosQJ75u8AAAA="
  },
  "/gallery/2026-10-10-s03-six-gears-beat-e-color-wrap.webp": {
    "width": 941,
    "height": 1672,
    "blurDataURL": "data:image/webp;base64,UklGRjQBAABXRUJQVlA4ICgBAABQBgCdASoYACsAPt1epU2opSMiKqwBEBuJQBTisYsNmrAxcq3W/+rA24/PAg/eFj9MIzZETJXmYJpgIAD+7EyvvYvdJfHJ0mZo17Gjz1Zea2hELu4AM7PBqCYwWrN08FwwZl1R8UJAlkeB87k+5W04iyb+i3PwzeJaV6+9ecpabFFB77E6myyQMaiS4aICMN4VtucIQINEMaA14w8z1IFENVFg+B9X+d8J7FvNZNeAqDOGKWLDBHDnKsdm86adKVgh9DJwtMYnYs5PRaLoonKqKsXSaL3pkNX3jA6TLo1NsCt5gXqDUoFW1HnkbKYuTzqfENBRCh9eha0oO6vJs5bZvp3Pue+egX0sGzH00xqDhkhG0uuioPtU1favyUH/QAUCVaaMCwAAAA=="
  },
  "/gallery/2026-10-10-s03-six-gears-beat-f-ppf.webp": {
    "width": 941,
    "height": 1672,
    "blurDataURL": "data:image/webp;base64,UklGRp4BAABXRUJQVlA4IJIBAAAwCACdASoYACsAPt1iqU+opSOiKqgBEBuJQBOmdNzlgAErl7wy0xzidsUPOdou3ObFOS8GLrfX6CX+aXYILaK0FzqjBKDziiFkeAD5E/1U7JT2lm+L7QdQu93EdM9zWrzLdWEofNisa+Y5CYyduPVeeEZUNL+VIY7Df8iYMo+d/M7EGu7ILHfJfnoRchUXPSLJr6t37sZ8NLPdfmOMB0F7ZfNhnpIX1/5aZxrN18wMeM5hyQFuweMdAXc6qP8R8rupLAVo8QUH6scUeQ0EDNYygk4OieatCqmrBVveLJvObxWnL8UgSTUEqYUyyJWu3fW84Wuqx0TzwW+z2uqJqwtIZKUqcf56dYcAAztaABTZfMVZ1uQJieqlqE7zlybkR/xjTDcUHIYw9PucZXMa4gRkvrqP5CgAUoSAGHb5Aluk10WpzfgtnzRhg8LSTMfDtXB4p/9vdBno00R6KfzEXMYJXI2CNb8Gq29KxmGc7pgWYyGf9wgkZJyn5BMwvwL2XdRgouDrd/tY1/85FW8y5rYAAAA="
  },
  "/gallery/2026-10-10-s03-six-gears-character-reference.webp": {
    "width": 1122,
    "height": 1402,
    "blurDataURL": "data:image/webp;base64,UklGRtYAAABXRUJQVlA4IMoAAABwBQCdASoYAB4APtVao0yoJSMiMAwBABqJYwDKAYxE32aZ1eFRoswmeiwJZGmGl4vbzK+AAP7qgex9dCVnwUbmkhAmnsV0n8lzkWrTx/oBgusgT8CJa2+eO3wZfRDnGXrOq+Z+p45wScGsgBBmGpqsT+F4lasoFxLh0wN8ZX7SfViAOLIEXXNK4rJIZPABA/t/cSaE8O9LsHdfoAna6voRPAiOXZWrWghbK9exW0yn9nrVPzWmiX7B8QqFm853MawC0UiExzmaAAAA"
  },
  "/gallery/2026-10-10-wheel-white-background-hero.webp": {
    "width": 1086,
    "height": 1448,
    "blurDataURL": "data:image/webp;base64,UklGRsoAAABXRUJQVlA4IL4AAABwBQCdASoYACAAPt1cpkyopSOiMAgBEBuJaQAIFo5uW+1+0wWYJcVgNZ+xtVBRgUdTbhAAAP70y5Ha9mJ4qLEOEWD7Z6yBA96wvmhev/tHnhIeB55ZVfvNdJisDg7+DDv0Z10kMB4OZzw6CxpMx7Qk19MeK2fs0OQh0TsRU/0EkOYoTIRD1VsR7IP27E/spDv+CjFFQLlTuIjpAIxkACCbQUvgxdyb/NX61T7yi5VLJFhVNA8CvPruMxo6OsAA"
  },
  "/gallery/2026-10-10-wheel-white-background-original.webp": {
    "width": 1080,
    "height": 1920,
    "blurDataURL": "data:image/webp;base64,UklGRs4AAABXRUJQVlA4IMIAAABwBQCdASoYACsAPt1qq1GopaOipWmZEBuJaQDRCYv2ZIdh32LBir0woPtX0LahEa/Zaq4AAP6LYfr0mw+cp3VBHJcP7tNAgzXYxdILFhfCQ6GrwJQFy8fZOlCsWR19Dhqtrcxvj97QBvzyViE39HJMpvI/RVcAYKzu2GdipZtqM3V9fVaqV+iB8ONsYHHCYoyy/+XKgboA4d7wMRGPocejFhERtEuKYHlRdc+Hpu1i/jJpu+v4WBAzA7n+qX7Q+AAAAA=="
  },
  "/icon-192.png": {
    "width": 192,
    "height": 192,
    "blurDataURL": "data:image/webp;base64,UklGRj4CAABXRUJQVlA4WAoAAAAQAAAAFwAAFwAAQUxQSA8BAAABkHNb27HH2p/YdpmOY7Oz7ZnWtjvbrGzbZbqxbauLrnNX7/N+60tETIBr/E7LV7SORtYVrvQcmReFFdwZPGdQShSm6Tdmn3s5FxPZ0nrAMC1L2dM0kvGYYWCmGp2NIPEzGGCGdCEpLLefDEkCibsp6SHbnoHMAIT0qFXI3L+SAAkknXb+xI0HQAgF0ZnWvvRxX+UloPd7ynxu+CGfeWZMdKG5bapBgsDtCVu6hbjCZp8lzAw11Kl6TouQrvt/8FIEtjzF6nr4xs7/X19jCCQM/Tzm6/328dG3GMgIXviS7aMOPAiDJ/ucN/naK8zAAOPhod2xPpfS9inh5yo2lrgIk0q7LFi7du3c1q0TXGMDAFZQOCAIAQAA0AUAnQEqGAAYAD7dYqpPKKUjoigKqRAbiWIAt7ncC3ivun7ABOkBgpnGlz4Eyesa85VJ8qKWgAD9z1uD7MAu3l+L2Srf7lYOeWTk9Nk/Fv7354sKBA+ubqfriYVyR4LJhf8vuojIOG29T6wTnCDNBx2jBiqmg+GhHeLrNJBwHa02QunhRLNmHm0FaBtiyip/PKFa8ny4UxQu/R2rBLW7sFwnRSB1lHjj0lfEPnfj3R69PNv80gFtOrFgAhBPZ9tP3GkY3TS3jecEO+M5idqdgImDQQ0H96C5zNQ2vc+cQT0h8Qev29tGmZyz+OBnaWP5ds3/XCjE+i1UHvpWaFs1cOmMfXmQWAAA"
  },
  "/images/blog/2026-03-21-openclaw-youtube-reading-comprehension/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAACwAwCdASoYAA4APt1apkyopSOiMAgBEBuJZwC7ABugORpMGayoAAD+1eulJ+vJHpx4n2j0r3oEQ+4RrTx4nOMB1iVfQ/f7SfHAAA=="
  },
  "/images/blog/2026-04-20-ai-fable-prompt/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAAAwAwCdASoYAA4APt1epkyopSOiMAgBEBuJZwAAetDvp7oAAP7vaCurEUMBe4/rD+9p7snKhXVw7fNzGnViuOsYXPxjG5yY39SdWHzuEco2xQAA"
  },
  "/images/blog/2026-05-10-agentic-workflow/agentic-vs-digital-employee.png": {
    "width": 2203,
    "height": 1308,
    "blurDataURL": "data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAAAwAwCdASoYAA8APt1apkyopSOiMAgBEBuJZycAAAwuJhxoAP7wqR9Fm8E8N9EHWd6SBZkenxB1fPvCkE5ncqB+2wlgAPkOFf2XIaz+5xh+GpEFGG8n/h9QAAA="
  },
  "/images/blog/2026-05-10-agentic-workflow/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAACwAwCdASoYAA4APt1cpkyopSOiMAgBEBuJZwAAW+z4OAxTrp0UAAD+0xo1Etwxr2gzjfC/vDSbOp80/jr4kfPixuxpLTDepRUdP3ANCvcBN3QBTIF7PZBEfYSDt3HAAAA="
  },
  "/images/blog/2026-05-10-agentic-workflow/four-parts.png": {
    "width": 2223,
    "height": 1138,
    "blurDataURL": "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAAAwAwCdASoYAA0APt1cpkyopSOiMAgBEBuJZwAAetHB1igAAP7w0ItSv4CuE5+iRCH4stIkMGuX2LN/eL79dP/AAAA="
  },
  "/images/blog/2026-05-20-ai-enterprise-efficiency/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAACwAwCdASoYAA4APt1apkyopSOiMAgBEBuJZwAAW9u/zIZ+XjEMAAD+5yfKtjf3KXJlQZ0aKtfJ7OmarOJH4zZshrL6J+ydQgAAAA=="
  },
  "/images/blog/2026-05-25-computational-thinking-guide/abstraction-layers.png": {
    "width": 2425,
    "height": 958,
    "blurDataURL": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAAAwAwCdASoYAAoAPt1cpkyopSOiMAgBEBuJZQAAg8e2EVIAAP7wwG8p24rdb2WP6yMwIeUV0K+4880JV8xq7vhxkmJ22hmdLP/28lAAAAA="
  },
  "/images/blog/2026-05-25-computational-thinking-guide/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAABwAwCdASoYAA4APt1apkyopSOiMAgBEBuJZwAAW/BUBdR/t3AA/u1YCq4IzETYRITCK+zTMCZJUW9c6zPsg6jGfZaqbHOzDvFwAA=="
  },
  "/images/blog/2026-05-25-computational-thinking-guide/five-stages.png": {
    "width": 2405,
    "height": 962,
    "blurDataURL": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAADwAgCdASoYAAoAPt1cpkyopSOiMAgBEBuJZRwAAAi+wAD+8NN6CsBdCsNEbP7bCCF7tYM13t1JAdGdBF1x+qfYtV510SfklK+/7yRwPzsAAA=="
  },
  "/images/blog/2026-06-08-first-note/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAAAQBACdASoYAA4APt1cpkyopSOiMAgBEBuJZwCo9CB0JP8pFq19wPB4AAD8xl/Qvj4QAjwk9ekpBsksQKPaNsI2Pqh6H5Wfa6JaCZ6EfgooUBv4+xaOgAAA"
  },
  "/images/blog/2026-06-12-color-rendering-ark-seedream/business-flow.png": {
    "width": 2253,
    "height": 1288,
    "blurDataURL": "data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAACwAwCdASoYAA4APt1apkyopSOiMAgBEBuJZwBTAAecl9NnphSS0AD+8fgAwq2ADe4xCj8CEtEQr1ta/tNNjiS0NkJVWpAcgwVi5EmrixRE+xEBG7nEQWQAAAA="
  },
  "/images/blog/2026-06-12-color-rendering-ark-seedream/color-asset-library.png": {
    "width": 2282,
    "height": 1008,
    "blurDataURL": "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAABwAwCdASoYAAsAPt1apkyopSOiMAgBEBuJZ2DrADcurCr/9ZgA/vC9jETLUYwtaa6rnvbabTXdEHiAHIWJPIQB55t1TqRbDjtP/zTuM5elcZAAAAA="
  },
  "/images/blog/2026-06-12-color-rendering-ark-seedream/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRngAAABXRUJQVlA4IGwAAAAwBACdASoYAA4APt1cp0yopSOiMAgBEBuJZQC7ACHiGCKadzNXNZKgsAAA/tMqeJg1jUmW8fEj4ulW9dR+qe+MpNLyIDrromdXkx34SdxkbnC6SPpMC4kUg5vIzRmga9Vi1Wb4brQs7H2O7AA="
  },
  "/images/blog/2026-06-12-color-rendering-ark-seedream/enterprise-skill.png": {
    "width": 2202,
    "height": 1168,
    "blurDataURL": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAACQAwCdASoYAA0APt1cp0yopSOiMAgBEBuJZwAAVGPqLdUH6BxAAP7yMz6J+/qF4OnnvfiirwWDDd1wmIs2AI7UJ/EeoXvAHSE1uKwm7zl0AAAA"
  },
  "/images/blog/2026-06-12-color-rendering-ark-seedream/provider-chain.png": {
    "width": 2282,
    "height": 1388,
    "blurDataURL": "data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAAAQBACdASoYAA8APt1cpkyopSOiMAgBEBuJZwAAXjDS8UaCLigyAu+AAAD+8jMdFf0yHV5gWXANosOFezfJxJLcZXlsXMlltAtPbgf0YPRM51mSoJTpRJNgCn4cAAAA"
  },
  "/images/blog/2026-06-12-hermes-feishu-bot-config/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAADwAwCdASoYAA4APt1cpkyopSOiMAgBEBuJaQC+SCHcf5PJj7X+ye5AAP7vu/FZm/t0ZNJ4vzQh9KlHe4xlc1OF/lKBdKWaIFQM/e+EbLcOqGaAAAA="
  },
  "/images/blog/2026-06-12-hermes-feishu-bot-config/scope-sources.png": {
    "width": 2162,
    "height": 1058,
    "blurDataURL": "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAABwAwCdASoYAAwAPt1cpkyopSOiMAgBEBuJZwAAW++936YMgAAA/vOZoCHvZ+8j7oWwYAXnQqfGE09It1T8h/OAgAA="
  },
  "/images/blog/2026-06-12-hermes-feishu-bot-config/two-paths.png": {
    "width": 2285,
    "height": 998,
    "blurDataURL": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAADwAwCdASoYAAsAPt1cpkyopSOiMAgBEBuJZwAAXE71s5ZEfQOM91wAAP70286oLYEhOLgUMiQj4maRwenxpAVfX/5ewAAA"
  },
  "/images/blog/2026-06-25-why-write-prd-spec-before-project/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAABQBACdASoYAA4APt1epkyopSOiMAgBEBuJaQDImYuG36064LnFtFFEsrmYAP7x2pl/SPpuAOH/7jdKW6NcelPSCwoALb82a1vii4OjJmsvKFRN7jPz96b3YPNkTmfkDqd38Qa2D33iY8YIZqBgAA=="
  },
  "/images/blog/2026-07-09-api-basics/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAACwAwCdASoYAA4APt1cpkyopSOiMAgBEBuJaQC7ACHe96tYQpIVIAD+7Xo6Vko+KteBDRfbNbcI6Y3K85uac1OPCENxmkyAAAA="
  },
  "/images/blog/2026-07-09-git-version-control/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAACQAwCdASoYAA4APt0+s1SooiWjmAEQG4lnAABchV2yEvNIC3KgAP7tRPc3eorL4T5Qr2XcbNn6AasXInLrDY30ygx/VkcqEh6BLjWfN+gAAA=="
  },
  "/images/blog/2026-07-09-github-remote-and-mcp/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAACQAwCdASoYAA4ALqVut1ujKKioiICkSzgF8kId6x2ktpGgB0cgAP75cgCmT8DJF1rWYveqi8W2KhWiV3/TQExM1oW/GpGaIj1fTMuMNQju+2xGu20ulVvvTufbHv7LHUAAAA=="
  },
  "/images/blog/2026-07-09-how-network-work/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAADQAwCdASoYAA4APt1apkyopSOiMAgBEBuJZwC+SCHes4dN9oRj3AAA/uqBtefoxKolXqRDrFENtCRL7rMBRw4KXblrKsOVLG2Ji7V1JpjXZBTCBRMuufits2n2+FoD8AA="
  },
  "/images/blog/2026-07-09-how-network-work/http-vs-https.png": {
    "width": 1882,
    "height": 1253,
    "blurDataURL": "data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAADQAwCdASoYABAAPt1apkyopSOiMAgBEBuJZwC/OCK55zRa2N3xjAAA/vN1tNj1YCucrK3LgiEcGkw9EauOvOjWUS5xCR3kFwukI6YSKWv8BAAVdcJMAA=="
  },
  "/images/blog/2026-07-09-how-network-work/six-stages.png": {
    "width": 2203,
    "height": 1133,
    "blurDataURL": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAADQAwCdASoYAA0APt1cpkyopSOiMAgBEBuJZwDImCIGzjIez5y3uAAA/vOTmJe7mMteFgnyGFdIlcvrZPSjYPRDgm6zXsdhmpJZkhs2ZRVQVWAA"
  },
  "/images/blog/2026-07-09-js-modules-history/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAADQAwCdASoYAA4APt1cp0yopSOiMAgBEBuJaQDCgB49UnU+uLn8+AAA/sP9s4IcymVoqE9D+qMmOGc3GvMf7/0hzaT/tb739YaiTvcdEGyDaa4vEAA="
  },
  "/images/blog/2026-07-09-know-your-computer/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAAAwBACdASoYAA4APt1cpkyopSOiMAgBEBuJZwDG9CHetpQNGQv+BnszkAAA/u/SrrX4YtX4OzPaVNbeviJETgThharedC6Kp0lVPz/DpEGIIfQwhv0YUEQdDduzt50cg9L/JErny/BAasLa32M02qHKT3A1ggAA"
  },
  "/images/blog/2026-07-09-know-your-computer/extension-myth.png": {
    "width": 2143,
    "height": 1153,
    "blurDataURL": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAADwAwCdASoYAA0APt1cpkyopSOiMAgBEBuJZwDMHCHht9Iyin9s1LMAAP7021V21c0BDHtSE7lvhWhtbexk7qyx0aISjV1M9AAAAA=="
  },
  "/images/blog/2026-07-09-know-your-computer/file-tree.png": {
    "width": 2103,
    "height": 1114,
    "blurDataURL": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAACwAwCdASoYAA0APt1cpkyopSOiMAgBEBuJaQAAVMHOQnfBly5UAAD+84MpKHz/5Z8KCOpkNGmqy1Lga9xItJTVVIhAAA=="
  },
  "/images/blog/2026-07-09-npm-and-vite/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRnIAAABXRUJQVlA4IGYAAACwAwCdASoYAA4APt1apkyopSOiMAgBEBuJZwDImCHQSpbC8zcE+AD+6ncVpA4D16+lVsWWTOegqJjuTxCbj1Mfr89axeUJJ+WQRK8IVlAfvAGHHzPj9NVY+bxhkrSS7PqsEV9hSAA="
  },
  "/images/blog/2026-07-09-react-data-driven-ui/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAADwAwCdASoYAA4APt1cqE0opSQiMAgBEBuJZwCsACHhnAdM1hGuEgyIAP7TUpQkXGPzpoSQfkfFQV6CO3d9wrnrFiq24wQSbCrU5x9wipEGXyL1QSuangAA"
  },
  "/images/blog/2026-07-09-react-frontend-rules/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAACQAwCdASoYAA4APt1cp0yopSOiMAgBEBuJZwDA3CHhmUa/7d0AAP7DhjZAMPjpa3GMi1Ddffa4argznEEBaQ1MYTaEftNT3nTfHjHtovYzu/owAAA="
  },
  "/images/blog/2026-07-09-server-deploy-and-nginx/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAADQAwCdASoYAA4APt1cpkyopSOiMAgBEBuJZwC7ACHgCyXUuPYp7lAA/ow6uTsTusXqJ86JrnU+gzCikUWBGX62JoVEYsiQb9pvsS1A1GCSVXTPcTkQAA=="
  },
  "/images/blog/2026-07-09-terminal-linux-basics/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAADwAwCdASoYAA4APt1cp0yopSOiMAgBEBuJZwC+SCHhgTwVGf5jrIAAAP7zfaIBZ1A7SXvrJpgy3lBT1Oi4rV8sjR2VMEYi4r3a/ymaHkiNEf68xhhmQ0wA"
  },
  "/images/blog/2026-07-21-api-practice-review/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRmgAAABXRUJQVlA4IFwAAABQAwCdASoYAA4APt1cpkyopSOiMAgBEBuJZwDE2CHfh/ToMAD+79ATA8U9f7n15G1Gfp0hL7alG3ZKjwxMA1sJ6zvBej42DsXUzDKyWkCEUi4lpOV7X6S2WAAAAA=="
  },
  "/images/blog/2026-07-21-curl-from-zero/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRn4AAABXRUJQVlA4IHIAAACQAwCdASoYAA4APt1apkyopSOiMAgBEBuJaQAAW+Hq8fsGDjMAAP7vvkyRu4Ii3zVAUQuBhkP7cxR7orKblK6a+orrAc7cOBOM6takIiy9OEPOn/D+Uj3CIXbs8Zz8cyUszXAmvQTrzTvpCPpMjtewAAA="
  },
  "/images/blog/2026-07-21-nextjs-deploy-pitfalls/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAACQAwCdASoYAA4APt1apkyopSOiMAgBEBuJaWVuADc14dJHe0igAP7vSpSzVP7kESZW4pkB5/lVRMt6d+H6AAAA"
  },
  "/images/blog/2026-07-21-nginx-from-zero/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAAAQBACdASoYAA4APt1cpkyopSOiMAgBEBuJZwDA3CG/f125VlDrkA16wAD+1C67/nz6beRpJrgViaUI3sUhrG0HZ+DjCqOadh7okZAbMk6oVoe4l7QAAA=="
  },
  "/images/blog/2026-07-22-ai-agent-12-principles/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAAAwAwCdASoYAA4APt1cpkyopSOiMAgBEBuJaQDImC0B5mIAAP7uzYgaRvl9589WB1MgZ7SZRGEpdyKnW+dWnqwonG0WEDrbPr1mq8BwSRDRuotO9Uig/AAA"
  },
  "/images/blog/2026-07-27-vibe-coding-terminology/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAACQAwCdASoYAA4APt1cpkyopSOiMAgBEBuJZ12AV5kTjb5hogfyAP7txuJuaefYhAFhVwoz1tTUL1j5UCijgCVZRZpe/WMEdGAXtxUO5bAAAA=="
  },
  "/images/blog/2026-07-29-hermes-multi-profile-replication/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAAAQBACdASoYAA4APt1cp0yopSOiMAgBEBuJZwC+SCKUgr5Xi7O+NM+WAAD+54W5jOwjWE/a03AgxWoVHZxTga2rMPTtjjj1uRfcdRq4Gj1az1Hnwaw8tIAA"
  },
  "/images/blog/2026-07-29-hermes-multi-profile-streaming-practice/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAACwAwCdASoYAA4APt1cpkyopSOiMAgBEBuJZwDImCHf5bYDE/UBAAD+5xqMDnjAmkhWePFPl/e6kDTj4AfaorN+eAFXQAAA"
  },
  "/images/blog/2026-07-30-feishu-image-generation-fixed-workflow/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAACwAwCdASoYAA4APt1cpkyopSOiMAgBEBuJaQDG9CHfpP2bK71RYAD+5yghPNuF8oHMdHAXWJcJUHDIuqxV1FU+tnAKSK1HS+xG2iWBdrCAAA=="
  },
  "/images/blog/2026-08-13-ai-era-seo-survival-guide/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAAAQBACdASoYAA4APt1cpkyopSOiMAgBEBuJaQDImBKgP/SSl4N9n8UUgAD9D+UDaFhkCon+jLGUMcCu4uBS2V6BwZEZ4fvcwESMEpr57chjhr7R8VYBrfb19iYblZeDZkAnMb4cc0wAAA=="
  },
  "/images/blog/2026-08-22-ai-teaching-system-design/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAADwAwCdASoYAA4APt1cpkyopSOiMAgBEBuJaQDLLCICg5Y5xrTa4aiAAP7tVk10UA9AOtz8l6vp3y8Q4CCQkeImR6ljIdVxiur/EkWC4DCxdDAQYlSCAgAA"
  },
  "/images/blog/2026-08-23-ai-image-generation-methodology/close-up-neon-rain.png": {
    "width": 1023,
    "height": 1537,
    "blurDataURL": "data:image/webp;base64,UklGRoQBAABXRUJQVlA4IHgBAACwBwCdASoYACUAPt1WpEyopCOiNVgIARAbiWYAnTMWffED+gCWclABFHBAKqaExmT9IfbrG3kQjIzDMiyh2tQTsX2f1rUAAP7pc/dqj0fOrN1wu4y1oZ2K5AShH78iKLO5ZWDfSF+JUiSSIvl9l0IPV5mcpkFdNUXUUdwvrD6fgFNA+2mflI4f3BGpb4gKtZfGo5087/Pimg8MSSuX8+gRlQMO74LUfYORXN5QZ2W074XPYTTb8wsVU5kEq+fh1oGfE1vZ/BKLmkOobrEBCEsUnQMPX2J4ot+dgo0dsu4lLfE0ef2DlutoqtVXtrkdPJgL2knywJUcWa90V8/Gnn151nKaoIuIXMUy6iEE1QROo6ZvyJYMzCR9SzD732BgBl4+GLXVy0g87o7koQlJqi5BK5fQJOnDL+7QheKcP9eLd4BCwxeR3DEv9e7Z5gi8WDkHd1H1lqR1JcOAThVooW+Xh8V+botLZjxyd2KVtztJRCPfz4NaQAAA"
  },
  "/images/blog/2026-08-23-ai-image-generation-methodology/extreme-close-up-neon-rain.png": {
    "width": 1086,
    "height": 1448,
    "blurDataURL": "data:image/webp;base64,UklGRgwBAABXRUJQVlA4IAABAAAwBgCdASoYACAAPt1cpkyopSOiMAgBEBuJaACdMznG+mABXwPvHKMJeBMnmlm68/rrhMfaA+re1LkYAP7qSuztnm46pI9HVgDYlA7ygBBm8x9I5FA8Au4AHH3Cowts6ZX1OnbQLp3/sHLrvjy2r/nMlQw7nnGr9tjxKKiyJlZ/cuzfVJH++aMHQLwpelZL+ohzk0jE4PUHJbN/n/FN/FjuVFSV5YdAQWJRfSffZUuNnISU8jXiHlpDRwVqVhEe6SPSU6yeVjReIMVvOQbJnM2BVAer3FooMWlsSYBsi8fU9WAp01s7ZRwHKGZIa1XkptceSJvSMswwrVEmWPTzeAAA"
  },
  "/images/blog/2026-08-23-ai-image-generation-methodology/extreme-wide-neon-rain.png": {
    "width": 1672,
    "height": 941,
    "blurDataURL": "data:image/webp;base64,UklGRroAAABXRUJQVlA4IK4AAABwBACdASoYAA4APt1apkyopSOiMAgBEBuJbACdMoR2WCnKEvr2O1sAsE2XMAD+3dU1JwEalzZT89UeZjU1I+kghJl0Q7/T4v97scFbfaJnBRCPKSw/QrZu5vOox5tSMZ0WWCOsc94LgFJiAwekZh27kqj8/BfzORiepyt2QshLE0Zp+57DUWFOoHwFtI17Zh5rPXgSAiGgpYIl61tq0n1ebIbkJmKREBR2D7iAAAA="
  },
  "/images/blog/2026-08-23-ai-image-generation-methodology/eye-level-neon-rain.png": {
    "width": 1448,
    "height": 1086,
    "blurDataURL": "data:image/webp;base64,UklGRuoAAABXRUJQVlA4IN4AAACwBQCdASoYABIAPt1kqU+opaOiKAqpEBuJYwCpD1/OIC0OzC3hEq05FHPj/GOW3Ac/RJdZWAAA/k+ntsO5ei1qa9DiGeEdBRUcE0Rw3pWpESP8NWJl4p4Mcrpn3A8zCor0xZctbYlJeZmuLQ6iVXdbnt3elFuGoCkhLzW9NcQPZnAxYZO5v/NSnmn4+BiK4Udc1KIS6b3zi8SLnUzdDpB4G05X2KPflDFlbj3duLlcGn0EEZYjTtw3BLkuEbsBPId9nbtO6IyMquk0Ee8Kd8XUidwjm5RccXrCA74jQAA="
  },
  "/images/blog/2026-08-23-ai-image-generation-methodology/full-shot-neon-rain.png": {
    "width": 1672,
    "height": 941,
    "blurDataURL": "data:image/webp;base64,UklGRqIAAABXRUJQVlA4IJYAAACQBACdASoYAA4APt1apkyopSOiMAgBEBuJZgC7LwAccAiS+doI/k8CdLTL3wAA/vRTCOVrwOCLA0AWwTnQyJ6Cb9g82KQ/ZncINPYf0J60xKDzAlQHsawsubLcU2w0zFb0U2Hj9XiufcnX3+CBZFMzLiVpt0+uRcwk/l5Hfuv4DwT7Srf/9l+/G8QT3h0J5Gn+iSHMgAA="
  },
  "/images/blog/2026-08-23-ai-image-generation-methodology/high-angle-neon-rain.png": {
    "width": 1023,
    "height": 1537,
    "blurDataURL": "data:image/webp;base64,UklGRuAAAABXRUJQVlA4INQAAAAwBgCdASoYACUAPs1MpUynpCQiNVv8APAZiUAYmzEuhVZIKpiCh3riTud7V+XNWkoy8+TadXMkur8AAP7168DYK2cJTjwwFiONGMNVEJDCIJHECWaQzauaIXkPqDLGRmvWzpIAyo7I3dWnP6+M2jqwRlX/lUwlq1vsZXX2il2XdGgQNRT+W/gMbHFaoyA2hYTcQF/7em3rg9KNHAOEQp8g3t9zS0wC3HCqARwRAUSz9bd2W/wxI7UnJV3nPBO9jus4hT8vi/1jZ1PXZ6t2Z9i/T+gAAA=="
  },
  "/images/blog/2026-08-23-ai-image-generation-methodology/low-angle-neon-rain.png": {
    "width": 1448,
    "height": 1086,
    "blurDataURL": "data:image/webp;base64,UklGRvwAAABXRUJQVlA4IPAAAACQBQCdASoYABIAPt1mq1EopSOiqAgBEBuJQBOmZknMFUAmIBtpvwcaQzJjq6e5k/hoySQ+cAD+703E3Bheb6pQTHThXcqZZMuLPsYoXhVXq4Z/RvTHxnc71Yf5lpaOXla/mnbBB4APEDAD5e5D8xyq/O6EuQnbQjaFXFtOWLBEpd4dBhrA10lf0grPEV7sIOdNTNCVvSsFUWae0t1LXpFD44oify0N9IGAxcHLtkyQ5SnANP1BXS9r0HEIyC4b/xBL3phLmcSeYijRB7QyTE8KCNL/lnrrOobWKlX7Dr+zwgfCDWt9ueoSlkEtKTEAAAA="
  },
  "/images/blog/2026-08-23-ai-image-generation-methodology/medium-shot-alloy-wheel.png": {
    "width": 1254,
    "height": 1254,
    "blurDataURL": "data:image/webp;base64,UklGRsIAAABXRUJQVlA4ILYAAABQBQCdASoYABgAPt1ipk6opaMiKA1REBuJZACxDQSBhIPITMSSyrjAggqjo8/yVl6sssAA/vVqiqQ4apuxnSm6PvAFwDhEjJ+dH9AF0jWBw2IMzeDAp5mVwndRMS/buy4OkhIGUR/5fRuhvLWRNh/u3OwIyYyyVVgKKxEB4LWyifvAY4uxXGFd7RXCnkCgZ5yAt7zIFmI2jZxsHshAOdz4Jg2czA0/GLiggEoPXymOOEMuuBbAAA=="
  },
  "/images/blog/2026-08-23-ai-image-generation-methodology/medium-shot-neon-rain.png": {
    "width": 1448,
    "height": 1086,
    "blurDataURL": "data:image/webp;base64,UklGRuYAAABXRUJQVlA4INoAAAAwBgCdASoYABIAPt1kp1AopaMiqAqpEBuJQBbfXpHmOLK0YzeqZCb9GVm4s/wMWrE8jdP8Dkkqv4RgAP7yp2rbCsmC/JI+eN0TrjOLfWA0vCSnlmBnGXWe2hpp9s3ZG6SZREKZn/wWXRvMG6Q0P/zRBXApolUI3ASCPu4XwVvhxjZb7gTM2kNKax/5JsSP9ePZ4AJFkpetCcNNh0JhcUYsvJ325N597XoxMRJaKmGj+UcykGUhcdDTU0fxWpT1jsO+uN6pSmBEc4t7wenR731cgYEn1zzN2oAAAA=="
  },
  "/images/blog/2026-08-23-ai-image-generation-print-color-management/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAACQAwCdASoYAA4APt1epkyopSOiMAgBEBuJZwABHuovUsKmnECAAP77LF3C8fTT/11W/9Xn79RQyBjftEfFDo3Ntb3udPpwjJbdqLz5yTWut08uTw4dOrVgbpjZK4/xAAA="
  },
  "/images/blog/2026-08-23-crm-sales-assistant-feishu/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRoAAAABXRUJQVlA4IHQAAAAwBACdASoYAA4APt1cpkyopSOiMAgBEBuJZwC/OCIj/AMUo5TvhbrbRwAA/u2NgRw0vJGrYVriLY4u3O+X8yZbOgifuW4vfT24xLnh/TcoZVZEeoiHZF01XMmf2sxrz0LifkLP5is5Jmnz9834AhvEzTAAAA=="
  },
  "/images/blog/2026-08-23-doubao-video-pipeline/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAAAQBACdASoYAA4APt1gqU2opaQiMAgBEBuJZwDG9GlpSim1AtRk2e47QAD++yyc99IpK39HmUevuVBsZpfN/91RUDJSJSFmYH/7vJV+1q/Wx25W5iDW9FJ/xfWFJK0N2iaL5IGcFOR52YtC6kAAAA=="
  },
  "/images/blog/2026-08-23-douyin-cover-skill/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRngAAABXRUJQVlA4IGwAAABQBACdASoYAA4APt1cp0yopSOiMAgBEBuJZwDE2CHgVor/6BPF+g2bxaWAAP7zdPnw4PE0ezCex9fWZVmjwTyNhD1Flu6imtpWK6CIxBWnuCeaK4irwoSGNTJjyHTq3+j7GNDHAwtC/HAAAAA="
  },
  "/images/blog/2026-08-23-geoflow-content-production-pipeline/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAADwAwCdASoYAA4APt1qqU4opqQiMAgBEBuJZwDE2CHpRHlvYSQoZQwIAP7qjL4Gotjmu/hpvYMRQmnSUvKETW8sh8PdymdZGtkqmR7NJ0RGSAAA"
  },
  "/images/blog/2026-08-23-hermes-streaming-cards-feishu/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAACwAwCdASoYAA4APt1ep00opSOiMAgBEBuJZwDCgCHhh2e2BYiqgAD+79AM/M8JPMZU9Tr6ZCUVNEdQFXUIqQOMBrEWAZ1n9nxqL01Z4jH24sN1HL5ZAaXQ5rWXvkdivOAAAA=="
  },
  "/images/blog/2026-08-23-xiaohongshu-graphic-pipeline/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAADQAwCdASoYAA4APt1apkyopSOiMAgBEBuJZwDImCHfiUDe3sBAsyAA/u/CUayg/57+1LuWFGu/MGslDEtzDb8RPeQQAA=="
  },
  "/images/blog/2026-08-24-page-by-page-reading/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRoAAAABXRUJQVlA4IHQAAAAQBACdASoYAA4APt1cp0yopSOiMAgBEBuJaQC+SCFU6gVK7/9kCPRVXAD+6nw7mBeK78gmfpMuj8ECBkqW3aLggTnPPm/zHd/kr1PVJNs4+DbuWvLWCkGMVRPVRqPBOcrZMhRfH6uGZ32lxvLokCT2C8tIAA=="
  },
  "/images/blog/2026-09-10-ai-knowledge-base-matching/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRngAAABXRUJQVlA4IGwAAABQAwCdASoYAA4APt1apkyopSOiMAgBEBuJZw3EoAIwCeXqYAD+79eN/kELh4//VcWr8zjMUG2XCgv3zeDpiXRbKu3qm126RZMeaT1vFbhPaYy9tZVxWaOcVZv9nwuK9ER+VyIq/PTEA2gAAAA="
  },
  "/images/blog/2026-09-15-diagram-design-skill-engineering/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAACwAwCdASoYAA4APt1ep00opSOiMAgBEBuJaQDMHCHgZwr5UUZgQAD+78JMWmHHNALTs3dFBy91ZRS4OVb9UNbE0FeAAA=="
  },
  "/images/blog/2026-09-15-hypit-video-compiler-agent-skill/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRpQAAABXRUJQVlA4IIgAAAAwBACdASoYAA4APt1iqUyopiQiMAgBEBuJZwCw7GZHKoobOjOPQikLgAAA/vQIgCkgEX4faab8yQYqEUdv9mZUL3pSyJnpZTe3qcjdWsrxWVqH4s128uU8wmGJhap7BiDS3QKXdcllPZIg505f3rTKFaikO2XmdKO7SAfxuMoFFosYUl7o9YAA"
  },
  "/images/blog/2026-09-15-xialingguo-ip-cover-skill/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAABQAwCdASoYAA4APt1cpkyopSOiMAgBEBuJaQDLLC0H1ZNYAAD+77eMPenr8nUu9WdfuJkvapCHLsie+It+rx9bfAkszs/YlgNRjesr5ZiwAA=="
  },
  "/images/blog/2026-09-16-agent-skills-catalog-evals/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAADwAwCdASoYAA4APt1cp0yopSOiMAgBEBuJaQAAW+uXhruYtMu3Bi0AAP7TSDF+2DGFRTWoECN+Fy59ichVFhPf6x7uMrcgiN9r+g6OMsxqwAAA"
  },
  "/images/blog/2026-09-16-strix-pentest-closure-discipline/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAABQAwCdASoYAA4APt1apkyopSOiMAgBEBuJZwAAidpsPw6MYAD+7gKoJPyp5A+K6bckBphjlozi38PIAAA="
  },
  "/images/blog/2026-09-17-cwebp-batch-image-conversion/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAADwAwCdASoYAA4APt1ep00opSOiMAgBEBuJaQAAW2M+CFl/yzIf8/YAAP7fTH/Q9M5KtAPizsN47suFYiTpyea4d9x5XDuY86mjEpBQEZA5Kuad/zuH/FbVrkmuIMojLrJiUoSwQLQ4gjBltgAAAA=="
  },
  "/images/blog/2026-09-17-yichen-skills-source-available/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAAAwBACdASoYAA4APt1apkyopSOiMAgBEBuJZwAOcEzjkcHyzxf5WJUmSzwA/usl6sbDI5dBD/Ddv/eAYbz9VO+MPBMmlOXm6FsaOgcQp59NJfbnSdwBUjfwlUnu1vVNnD3gzx0oLBxehujGU/wAjRF00mvulF8LVcoVnvFYAAA="
  },
  "/images/blog/2026-09-21-json-render-generative-ui-architecture/architecture-infographic.webp": {
    "width": 1264,
    "height": 848,
    "blurDataURL": "data:image/webp;base64,UklGRpoAAABXRUJQVlA4II4AAAAQBQCdASoYABEAPt1aqU8opKOiMBgIARAbiWMAzCGvk7fBXauaip+SmrK2r27KB74AAP7zgTc/RXqYz7967BJfYNsTOnNR+BODRQOfFDnR5iI0dVg79JhjUqJsDyuDInyt/PIoqyeZuOkD82lSM9ooBc9IjcHzPsNzP8V/Kruw3lEa2QKWdg6/jInwKqAA"
  },
  "/images/blog/2026-09-21-json-render-generative-ui-architecture/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAACQAwCdASoYAA4APt1apkyopSOiMAgBEBuJaQDE2CG7wrTYozHAAP7qddnvUoUKRKw9v0SLrCRxeJTTvPYN0fj8p79OsWp7em/0EXJA/rJaquf3biQcHoX2AAA="
  },
  "/images/blog/2026-10-12-korean-semi-realistic-anime-prompt/knit-uniform.png": {
    "width": 941,
    "height": 1672,
    "blurDataURL": "data:image/webp;base64,UklGRvQAAABXRUJQVlA4IOgAAABwBgCdASoYACsAPtlYpEyoJSOiMBqtUQAbCUAZx2WCcpD4iMm7ORfTwl4DtioHKUKRda3yRzq3mzxE2YAA/vTTe+xv/6ldkT8GIMrjE7+LhELFxL3RSHqHUnhxGeEmpVaxVx+76/cD7yLDB7yR/IC1u9I868k7vgOuZcNNGTD43LwOwGlTwFCXyoxgdGHMFB3hc+DQ7RTkKOplJ7nWWaTymENnuQmAmjR1Q/Y8/7JhYIGSGFTNOzMEC2Hx2/JfsZtLNskykGq9yAbIh/OCoTWvM/HrCtuEx2IJmtlllw8YyHINMJXskwAA"
  },
  "/images/blog/2026-10-12-korean-semi-realistic-anime-prompt/ming-hanfu.png": {
    "width": 941,
    "height": 1672,
    "blurDataURL": "data:image/webp;base64,UklGRigBAABXRUJQVlA4IBwBAAAwBwCdASoYACsAPtFSpEyoJKOiNVgMAQAaCWIAw3QIHYEGBKgnx3YdQughx0XWpeIpB4cPqGfwJir+m6nd4GzCECAA/voVqOzqNSBlOaZzS8Rtl3vUst4WruuCTrs953HW27qScOvLRJVbHvAKYeiBO6JsS6eR2n6pEo9NVimMTw8Ch33OvKUEGnmxQ7/bNCVwe662EStjVaPo+b88RCqUAni9U2WfzqLqI0gGLCuF/tAOe+j7uq8yoLakre5KpMu6q859o1eRGYlOw25WQqrTugSxE+owkBPVLDxNOmbj+RxmkSCXczLs9/aW5VXcbNum2D6gbF4HyFMC+Tym8VOlWHTaZ0PTWkToK1UhypnMnRcQB/nSlh559YAAAA=="
  },
  "/images/blog/2026-10-12-korean-semi-realistic-anime-prompt/modern-qipao.png": {
    "width": 941,
    "height": 1672,
    "blurDataURL": "data:image/webp;base64,UklGRgABAABXRUJQVlA4IPQAAAAwBgCdASoYACsAPt1YqEyopSQiMBVdURAbiWUAzJgIDlaJwge5vZ21uHOBUJTdFx4M1LswDaPyga4AAP74uTlxBLaBZe/Kj91tvlSTean+vZ5SMLtc9VZD3JQLzxHzy/+8ImixkLWZrJDbjKj7B74QAwiFVR/bawdfyivBkh/EAh1K3l/V0MXQZMtCvXEo4iNCFVXGl0Pp77dc/gV6l1pEGR0AvVC8ZdeKAgWxjbtH93BFbM4hGg+vKqdi/6MxHsdUQOhMytJShYrsNdO9Ca+0R9vFS0ZGt1GO8UIUDT745eUvpbklq5q+DqWuMec62y8iOgAA"
  },
  "/images/blog/2026-10-12-korean-semi-realistic-anime-prompt/office-suit.png": {
    "width": 941,
    "height": 1672,
    "blurDataURL": "data:image/webp;base64,UklGRsIAAABXRUJQVlA4ILYAAABwBQCdASoYACsAPt1apkyopSOiMBVdURAbiWcA0umMbEqOlKjSCUQdBjOZbC7aG0IleDAAAP7008+pJ6MEvxa6VzVNm7jSMTDuCu+ozpcnczOexmaVTbMYHh5UBALW8KcWXpQ//MSZX5lLH+JP+AT44m5P965q8YWqltQatqiQwe7wTScyso39exOSWucN3p27cyd+VTt054hUXB0M+fkjpekNmzEs8IMZ7NN7FVJNVLCwbX/gAA=="
  },
  "/images/blog/2026-10-12-korean-semi-realistic-anime-prompt/raiden-shogun.png": {
    "width": 941,
    "height": 1672,
    "blurDataURL": "data:image/webp;base64,UklGRnQBAABXRUJQVlA4IGgBAABQCACdASoYACsAPt1kq1CopSOipWsxEBuJZQDLMbA6wG0wNBQJ5l3kTWtOcp7QTmbIj6JVnCN9WXjsdiDYNZgvCCWW+FUSyBpVrgAA/vluWGj5rpRmO13PXy3YSMomdH0arBuCvxpoLOAfTN4NYvXozamQmxYEqHvarpxQzF8Hf2Ywq4+k1kfoKQ6ujUlr6u6s/AFyk8a8KTVYd3h6SMJKKrOpGkqZkYcE6MelM44h6H+uGYt0Fev+akvzgXZMpBrx9qU/FaHY1YYT1gsDora6C+IZAJx1IEkWiIIc5kOrVb8PpwHSDib1lUctSMAprT/ZoZdJqqAYpTy9Hd4UG3wF6QzB1o9RSqcFgFMJarXuBXR0cJ4NxJ1w/xCbIZJ5aVilUVfsU9NfynyQgmThe5isf0aoyfarmnAfPozufw+6kDRvvOJQMq3iVezPsgEGR9/PbrmtbeVOeyPQbI38Y3NlIXnx0wPIAAA="
  },
  "/images/blog/2026-10-12-korean-semi-realistic-anime-prompt/republican-qipao.png": {
    "width": 941,
    "height": 1672,
    "blurDataURL": "data:image/webp;base64,UklGRsgAAABXRUJQVlA4ILwAAADwBQCdASoYACsAPt1cpU0opSOiNVQIARAbiWUABRKs39O28aujQowZKBcjGf/vuOxx2/ym2ZFAAAD+9+mWRcWALyiuDN+9NEdEtgLojCzsXyTrfViZjgaDbha2PlkBoEkI6sSV/kl92H+GVLjRnNJc1lTeq3NNrPXvOS0maXJspy7P8QXTVA6qCAI7yv4k+h9YgsbQdyATQj6FWn4NS8rUHzMTtyxqIgdnXz5fbSSkAsZ9LP2pJ4tM3awAAA=="
  },
  "/images/blog/2026-10-12-korean-semi-realistic-anime-prompt/song-hanfu.png": {
    "width": 941,
    "height": 1672,
    "blurDataURL": "data:image/webp;base64,UklGRtIAAABXRUJQVlA4IMYAAACwBQCdASoYACsAPt1gpk2opaMiMBqoARAbiWcA0jQ6iB7XoWdpfHV6N1ad/DZeIhOlUHxQF0AA/vcIhnjlMDLWkAJrrwmDmxKiG+vlYk4hkNprtXQhOrA9y/ykUPnjR7k0MGi+lT+Gh0F/VvXR5WUsnqgNP2XeuQveFmFAh4ZsrRkIFon7XdsI8kZmlY6u1rBlXu4hyxG930ruqLgiKT2oUxjpdWZ1xobxPdroPvvuAD3owWQfzBFsH4uKxM13tBAiQeCAAAA="
  },
  "/images/blog/2026-10-12-korean-semi-realistic-anime-prompt/tang-hanfu.png": {
    "width": 941,
    "height": 1672,
    "blurDataURL": "data:image/webp;base64,UklGRlwBAABXRUJQVlA4IFABAADwBwCdASoYACsAPs1SoUynpKMiOrZoAPAZiWoAtQkhugEoCrTsANIEz8ciBELkVbHz6xjVqKPXoNMbvvK+kFv1pUgI4n2MwAAA/voZfWC3uHEH+E4f98LQk97WU/wienrZAW1aZeE/RDgHcio1+pzq3cPC24TxIW2y12UdkagTPYMvnL6d+3gXNUMnXV/J4ich3RKFbqUaeEhIOebIB1kUQGLCp7qNXjqSee7rAodNOr38hN8+cTzboVvxtzrP4uGr4ZBJFHpAcyAbmdOHf/K5JFdNkGFGW6NN5Y/m9RB0R5PLYM/E431be89gsT/d+hFf2qAXFeJJlGZ57zW6e4xdpjQo0zHIxfyG30xEqGtuexKlJLd/tJV0uRNNoiyNhQRMP+KDTIQEA3u6B6xxbDgkqWZMPwCiCpKanonWnQiRY2QTbjz+rbZ5W+QPBXgAAAA="
  },
  "/images/blog/2026-10-12-korean-semi-realistic-anime-prompt/warring-states.png": {
    "width": 941,
    "height": 1672,
    "blurDataURL": "data:image/webp;base64,UklGRgQBAABXRUJQVlA4IPgAAACQBgCdASoYACsAPt1eqVAopKOiqrgKARAbiWMAzUssE6EU1yNbpxov9gNfiEjGLGscq75Jo3dxUK/wOUAAAP76FZ/vnUD90tgcD7MzZg8iCw/Vi8jWXHZppOlign11g+SCHriuRqhPm1IE8HLF+3C2DpyDPaIuGso+N6XYcHZRggScRUYGAKo0XKVqJkI0xl66D+i6TJ7+LRrKBoMLzkyjkjdFfxkUuj5RTlTP3/5ye2pOiIUt8zSSfZXfiQ8FuUlgVa8a9bQ6B/q7Wje7JmDsyZjPVfb3Zbur7WuuDBIo0hnGO+umiI5vf/LrGDNHAR20TlswfEAAAA=="
  },
  "/images/blog/2026-10-14-chatgpt-notion-knowledge-workflow/notion-note.png": {
    "width": 3024,
    "height": 1652,
    "blurDataURL": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAADwAwCdASoYAA4APt1cp0yopSOiMAgBEBuJaQAAXlvQK/HHvJ+U++4AAP7x04MnX/P84AlMD/M1MYbpD3LkuD/G1r+9tGDQAAA="
  },
  "/images/blog/2026-10-14-chatgpt-notion-knowledge-workflow/notion-write-result.png": {
    "width": 1788,
    "height": 1314,
    "blurDataURL": "data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAACQBACdASoYABIAPt1irE8opaSiKAqpEBuJaQAAL4bgPmlTzyXDMc0yFrg7ZAAA/vIpWxOKP6Bt+kf5Lquh04EmQ6CDWkTnkU2VDimdnTxERTgSQW3niXiGFIgDKsXqP4vqZtb5YY30pnCWEhAAAA=="
  },
  "/images/blog/2026-10-14-chatgpt-notion-knowledge-workflow/prompt.png": {
    "width": 1986,
    "height": 1292,
    "blurDataURL": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAACwAwCdASoYABAAPt1cqUyopSQiMAgBEBuJZQABHuu1sbLe48PrwAD+/nszRXPm8OeJ0IpEDU1yV6D/6T+WVpyhbVWdr62KhT9PBRH7f+lRVwAA"
  },
  "/images/blog/2026-10-14-chatgpt-notion-knowledge-workflow/youtube-transcript.png": {
    "width": 2988,
    "height": 1508,
    "blurDataURL": "data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAAAwAwCdASoYAA0ALqVut1ujKKioiICkS0gABc6gKb/U9IMAAP14/uFpgdiBg4JJeX3fLsYkcIJWbhZ4NkH28mj4GgrPziFMQbi/Wtqkr53EVzdiHq+i8ViOkapZs31IAAA="
  },
  "/images/blog/2026-10-18-ai-answer-harvest/cover.webp": {
    "width": 1600,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAADwAwCdASoYAA4APt1cpkyopSOiMAgBEBuJZwDCgCK51q6cty3B/IAAAP7s2TdP3tNHshRHA1KANkE4ZIJsLuKCtG5V/gAA"
  },
  "/images/blog/2026-10-18-ai-answer-harvest/ev-artifacts.webp": {
    "width": 1600,
    "height": 345,
    "blurDataURL": "data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAADwAgCdASoYAAYAPt1apkyopSOiMAgBEBuJaQAAetEDAAD+8CZeoBqznBOY21KCgAA="
  },
  "/images/blog/2026-10-18-ai-answer-harvest/ev-citations.webp": {
    "width": 1600,
    "height": 478,
    "blurDataURL": "data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAAAQAwCdASoYAAgAPt1cpkyopSOiMAgBEBuJaQAAetDEoAAA/vAIrlQRfWNTekvAAAA="
  },
  "/images/blog/2026-10-18-ai-answer-harvest/ev-runone.webp": {
    "width": 1600,
    "height": 280,
    "blurDataURL": "data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAADwAgCdASoYAAUAPt1apkyrpSOiMAgBcBuJaQAAetCkmAD+7+iJ/AbhpJjCsAAA"
  },
  "/images/blog/2026-10-18-ai-answer-harvest/pipeline-diagram.webp": {
    "width": 2936,
    "height": 1571,
    "blurDataURL": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAADQAwCdASoYAA0APt1cqUyopSQiMAgBEBuJZwAAXfTyXolLOyxVMSAA/vHUZQUJsLGgNBbeZUBJQKS6LgHBqBrvR08bJDiX1oXtyTMzxNc0oQAA"
  },
  "/images/blog/2026-10-18-ai-answer-harvest/pipeline.webp": {
    "width": 1600,
    "height": 435,
    "blurDataURL": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAACwAwCdASoYAAcAPt1cqE0opSQiMAgBEBuJZwDKAB6GLPrNPuYgAAD+8eFJ0QeNwUBaHvqgbJeEUtU8+V9jCWVlM29XZCfdcguEhAAA"
  },
  "/images/blog/2026-10-18-ai-answer-harvest/risk.webp": {
    "width": 1600,
    "height": 743,
    "blurDataURL": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAACwAwCdASoYAAwAPt1cp0yopSOiMAgBEBuJZwDImCHcOK4R0ZLSAAD+8gWvYd9G1stx0bm+wVILw1VOm030xZytvOAAAA=="
  },
  "/images/blog/2026-10-18-ai-answer-harvest/shot-q053.webp": {
    "width": 1600,
    "height": 936,
    "blurDataURL": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAADQAwCdASoYAA8APt1apkyopSOiMAgBEBuJaQAAW+wwltmWdD+f+AAA/vJIWayjvGZf3IlsFgFqjbIx/MeEzdpzHRvfruiES55xgAAA"
  },
  "/images/blog/2026-10-18-ai-answer-harvest/shot-q077.webp": {
    "width": 1600,
    "height": 936,
    "blurDataURL": "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAABwAwCdASoYAA8APt1apkyopSOiMAgBEBuJaQAAW/AxO5UZGfAA/vJDZxzNtCkuYFgbdsC6/4JzskbPCAAAAA=="
  },
  "/images/blog/2026-10-18-ai-answer-harvest/shot-q090.webp": {
    "width": 1600,
    "height": 936,
    "blurDataURL": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAABwAwCdASoYAA8APt1apkyopSOiMAgBEBuJaQAAW+/QRSNeEQAA/vJDZyEwLgW0M3yOD/dAP0xm30d/wEGwpK1dp7GAAA=="
  },
  "/images/blog/2026-12-03-shopify-images-and-overseas-accounts/diagram-wide-test.png": {
    "width": 2736,
    "height": 772,
    "blurDataURL": "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAADwAwCdASoYAAcAPt1cp0yopSOiMAgBEBuJZwAu/8CAvLfibqmcl0gAAP7v+/d6LxIEn1nKL0piVJNAYIkFGStI2FoQO/vRs0jYY6TqnQ5ge30o84VONgAA"
  },
  "/images/blog/2026-12-13-cindy-agent-platform/01-architecture.png": {
    "width": 1990,
    "height": 1345,
    "blurDataURL": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAABQAwCdASoYABEAPt1orVEopaQiqAgBEBuJaQAAPPV70mscgAD+8QW7yX1EpqLOfzTpdzOF5YSVyZwFAEN2hCCt0mZYAA=="
  },
  "/images/blog/2026-12-13-uiux-eleven-concepts/btnstates.webp": {
    "width": 1920,
    "height": 1080,
    "blurDataURL": "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAACwAwCdASoYAA4APt1gp00opaOiMAgBEBuJaQAAXAXhZHUH6Yty0AD+8dtliM0PQwHCFvRHy4p8mILaoqiX2ZkEAgA="
  },
  "/images/blog/2026-12-13-uiux-eleven-concepts/colorscale.webp": {
    "width": 1920,
    "height": 1080,
    "blurDataURL": "data:image/webp;base64,UklGRmgAAABXRUJQVlA4IFwAAACwAwCdASoYAA4APt1kqU2opaQiMAgBEBuJQAALfWOnuBg7WGlhAAD+82vT//QmCQgZKiQtGqOLNMpmJP3u3POGqstigh3ikWtls9A1w+ajPwUxAylO/aYKxUAAAA=="
  },
  "/images/blog/2026-12-13-uiux-eleven-concepts/cover.webp": {
    "width": 1920,
    "height": 1080,
    "blurDataURL": "data:image/webp;base64,UklGRmgAAABXRUJQVlA4IFwAAACwAwCdASoYAA4APt1kqU2opaQiMAgBEBuJQAALfWOnuBg7WGlhAAD+82vT//QmCQgZKiQtGqOLNMpmJP3u3POGqstigh3ikWtls9A1w+ajPwUxAylO/aYKxUAAAA=="
  },
  "/images/blog/2026-12-13-uiux-eleven-concepts/grid-tokens.webp": {
    "width": 1920,
    "height": 1080,
    "blurDataURL": "data:image/webp;base64,UklGRngAAABXRUJQVlA4IGwAAACwAwCdASoYAA4APt1cqUyopSQiMAgBEBuJZQAAW+sjbPLO2eo/gAD+9Bt1MBFKH5T9DxVW4CeZEH5QaSMsjMWZ68tsymLa1YAX1MzOwMhBMyHrccoDO4U9n9YHum6B+2EZgMsbb3M3bg8AAAA="
  },
  "/images/blog/2026-12-14-agent-context-project-memory/01-three-layer-containment.png": {
    "width": 2736,
    "height": 1272,
    "blurDataURL": "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAADQAgCdASoYAAwAPt1apkyopSOiMAgBEBuJZwAAe/QAAP7w0F/+EKf5MQh9CUM84SXe7H94m5c6+5LpuYAAAA=="
  },
  "/images/blog/2026-12-14-agent-skill-structure/evaluation-feedback-cycle.jpg": {
    "width": 1024,
    "height": 713,
    "blurDataURL": "data:image/webp;base64,UklGRogAAABXRUJQVlA4IHwAAABQBACdASoYABEAPt1iqE4opaOiMBgIARAbiUAY/IId383UbwyeX30F38EgAP7r7Yu7Mxkz2cemqJ6oKBCCRFk0gfyK9xsOcKtY9UowCVA0lTNjTWz/HedK8mNe27xhQ0nfC6PPC160aBoXQH/T2JMBnUw7EwhE8YVU4AAA"
  },
  "/images/blog/2026-12-14-agent-skill-structure/progressive-disclosure.png": {
    "width": 1800,
    "height": 1013,
    "blurDataURL": "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAACwAwCdASoYAA4APt1cpkyopSOiMAgBEBuJZz0nABR420P0THKAAAD+8JGsW7ZAG5a7suicsQtnOdrCMOBy0pJ48hU6EZ/1dnCTPgLlNSRgxVANmF7gDgAA"
  },
  "/images/blog/2026-12-14-agent-skill-structure/skill-anatomy.jpg": {
    "width": 1024,
    "height": 682,
    "blurDataURL": "data:image/webp;base64,UklGRmgAAABXRUJQVlA4IFwAAACwAwCdASoYABAAPt1cp0yopSOiMAgBEBuJaQAAUqA9ud1LqThwoAD+9N++5Gm6umLuQqCVEKHkx2M+hvLhGSZxZb2yQB8BprBlUqy0z4ngwQKHg6D08jG0LvOEAA=="
  },
  "/images/blog/2026-12-14-ai-agent-selection-guide/01-selection-loop.png": {
    "width": 1736,
    "height": 1470,
    "blurDataURL": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAADQAwCdASoYABUAPt1irE8opaSiKAqpEBuJZwAAL6qKOkWeWp1EegAA/vTeBmK7dmrdrI2p+bnW0fb7Auytpxb+s7po5c2VFqQYnyx1GQCP0jAA"
  },
  "/images/blog/2026-12-14-ai-agent-selection-guide/02-migration-boundary.png": {
    "width": 1736,
    "height": 752,
    "blurDataURL": "data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAACQAwCdASoYAAsAPt1apkyopSOiMAgBEBuJZ0wAV5kVASlpRmAAAP7wk2cRlxS/SSkDqaQvi4mOaJD0ZP5wSjWP2aQGurOda22zdWNjtg11H0WdFikw5sPd2zwWobQAAAA="
  },
  "/images/blog/2026-12-14-ai-as-a-tool-engineering-mindset/01-when-to-switch-tool.png": {
    "width": 1788,
    "height": 1048,
    "blurDataURL": "data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAACwAwCdASoYAA8APt1apkyopSOiMAgBEBuJZwAAW+mJg2RJjHvQAAD+9NPWLZDrZngGk3EjPQXwjx2sSKn3VpY+u0qdPmOB3Velrb3mIG0EIyrQNvWzJUHdJGm8T+VAAAA="
  },
  "/images/blog/2026-12-14-ai-as-a-tool-engineering-mindset/02-diagnose-loop.png": {
    "width": 2308,
    "height": 870,
    "blurDataURL": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAACQAwCdASoYAAoAPt1eqU2opSQiMAgBEBuJZwDLLCID+as+VeAAAP7zid4J4EdEhYb+NAqUaOeXES9edILoo0uX/JzulxnsgED8uOAAAAA="
  },
  "/images/blog/2026-12-14-ai-assisted-learning-loop/01-learning-loop.png": {
    "width": 2736,
    "height": 1364,
    "blurDataURL": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAADwAwCdASoYAAwAPt1cpkyopSOiMAgBEBuJZwAAXE67Qhwi59ad+S4AAP7yMvC1268wP1/Rd3a6YrzWahM7ty4lJEAQAA=="
  },
  "/images/blog/2026-12-14-ai-assisted-web-deployment/01-deploy-checkpoints.png": {
    "width": 2736,
    "height": 1022,
    "blurDataURL": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAABQAwCdASoYAAkAPt1cpkyopSOiMAgBEBuJZQAAW4Viu0seAAD+8jJFnbSkE6nNBhGaL4QS8tP8ZeSZcb44b5x/gmLs4gAA"
  },
  "/images/blog/2026-12-14-ai-assisted-web-deployment/02-permission-tiers.png": {
    "width": 2836,
    "height": 1228,
    "blurDataURL": "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAABwAwCdASoYAAsAPt1apkyopSOiMAgBEBuJZwAAXAXK+V06aAAA/vN1AuZHBJP7lRkFwV2N9+Jd8wb+WcOAAA=="
  },
  "/images/blog/2026-12-14-ai-production-two-pitfalls/01-roles-without-owner.png": {
    "width": 2736,
    "height": 782,
    "blurDataURL": "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAABwAwCdASoYAAcAPt1cp0yopSOiMAgBEBuJZwAAYc179h2u6AAA/vHpdCLayOP4Ok3GwLSlf/XdelEh34YAAA=="
  },
  "/images/blog/2026-12-14-cdn-nearest-node/cdn-topology.png": {
    "width": 2223,
    "height": 1353,
    "blurDataURL": "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAACQAwCdASoYAA8APt1cpkyopSOiMAgBEBuJZzyFABMThKJiX4IAAP7w0gGT1fabStuYbCJNVC0ONHENtiNoBWf+iKQIY/7ivaX/17QgLCC+AB0JsAA="
  },
  "/images/blog/2026-12-14-how-llms-work/01-lossy-vs-lossless.png": {
    "width": 2736,
    "height": 1072,
    "blurDataURL": "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAACwAgCdASoYAAoAPt1apkyopSOiMAgBEBuJZwAAeyAA/vDRVyhQPz5IUrWIpjYNcyyir3/8jZggAA=="
  },
  "/images/blog/2026-12-14-how-llms-work/02-attention.png": {
    "width": 2736,
    "height": 710,
    "blurDataURL": "data:image/webp;base64,UklGRkYAAABXRUJQVlA4IDoAAABQAwCdASoYAAcAPt1cpkyopSOiMAgBEBuJZQAAXfAejC9CAAD+8emWk/ds/RahEIRkwgPv7ZOAAAAA"
  },
  "/images/blog/2026-12-14-how-llms-work/03-agent-loop.png": {
    "width": 2736,
    "height": 1054,
    "blurDataURL": "data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAAAQAwCdASoYAAoAPt1cpkyopSOiMAgBEBuJaQAAYf9/kBAA/vIqUgGjILT7soBepta8FDtMAAA="
  },
  "/images/blog/2026-12-14-http2-http3-quic/http-generations.png": {
    "width": 2322,
    "height": 1133,
    "blurDataURL": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAABQAwCdASoYAAwAPt1cpkyopSOiMAgBEBuJZ2DrADdBQxnlgAD+8OMODFaXwz9OzBacte5F/U9GgjtjGf7sbPkSfkl12RHj28hwAA=="
  },
  "/images/blog/2026-12-14-https-certificate-chain-figure-preview/02-cert-chain-labelled.webp": {
    "width": 1672,
    "height": 941,
    "blurDataURL": "data:image/webp;base64,UklGRsoAAABXRUJQVlA4IL4AAACQBACdASoYAA4APt1apkyopSOiMAgBEBuJaACdAYvW5rzVplezXYa/4xVwyAAA/u2oNHuMqTYvRXFtwYqPepP66UEEq/QOHHTDJp+1DVD54kONGSj7cEOVzFXgFAKimd+8yYdCR3VV2TZyJU9W6e9y0ShNwVOQ8Maf0BgxrCl7YqsRXiSGfDjbPALYZSRgmWSlDLY2+hlmePXtm+btFnjTY04WDrmPuPbLT3QRj/8+Bqc8CY3GiLtbRYnLQAAA"
  },
  "/images/blog/2026-12-14-https-certificate-chain-figure-preview/cert-chain.png": {
    "width": 2143,
    "height": 1345,
    "blurDataURL": "data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAADwAwCdASoYABAAPt1apkyopSOiMAgBEBuJZQC7ACKbbAxls6ieQw+AAP7zyIz26z3tEWExVmghApAUu+FtQwW+11f6RkqAADbJRVmyNVznxy3/acoSNSum2w/00tXq1X1X7Si9LEhE9C8rANYAAA=="
  },
  "/images/blog/2026-12-14-https-certificate-chain/cert-chain.png": {
    "width": 2143,
    "height": 1345,
    "blurDataURL": "data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAADwAwCdASoYABAAPt1apkyopSOiMAgBEBuJZQC7ACKbbAxls6ieQw+AAP7zyIz26z3tEWExVmghApAUu+FtQwW+11f6RkqAADbJRVmyNVznxy3/acoSNSum2w/00tXq1X1X7Si9LEhE9C8rANYAAA=="
  },
  "/images/blog/2026-12-14-knowledge-base-and-rag/01-rag-pipeline.png": {
    "width": 2736,
    "height": 990,
    "blurDataURL": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAADwAgCdASoYAAkAPt1apkyopSOiMAgBEBuJZQDG9DCIQAD+8GQ+WE4Eznh2w9q+IdPsPrW8Pvem+RQUp3s9bHeV0VFpqaosUR6bAAAA"
  },
  "/images/blog/2026-12-14-knowledge-base-and-rag/02-three-sources.png": {
    "width": 2736,
    "height": 1244,
    "blurDataURL": "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAADQAgCdASoYAAsAPt1apkyopSOiMAgBEBuJZwAAe/QAAP7xBjYg/kvu6BJywQ502h5JM8Y+oGPq2UiDrUKAAA=="
  },
  "/images/blog/2026-12-14-process-thread-memory/process-thread-memory.png": {
    "width": 2122,
    "height": 1288,
    "blurDataURL": "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAACQAwCdASoYAA8APt1cpkyopSOiMAgBEBuJZwAAW+ylHs27bQ2AAP7zkRTKK9oH3/r8EEyJ5KPa31Df5jgpTEZsRXHEgw5vsh6ttCRL5QHfpbXQAAA="
  },
  "/images/blog/2026-12-14-remotion-animation-workflow/01-frame-to-motion.png": {
    "width": 2736,
    "height": 1220,
    "blurDataURL": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAADwAgCdASoYAAsAPt1apkyopSOiMAgBEBuJZwDE2DBsAAD+8NNha0JumxnqX94q9qse1g5BeP67hxt/PZ8+czr4gT/CqzAA"
  },
  "/images/blog/2026-12-14-six-skill-failure-modes/01-process-vs-output.png": {
    "width": 2736,
    "height": 822,
    "blurDataURL": "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAABQAwCdASoYAAgAPt1cpkyopSOiMAgBEBuJZQAAXK+mRBDLgAD+87hPLW4cEEFefTwqRRz4lfSP3+gKoYGAAA=="
  },
  "/images/blog/2026-12-14-six-skill-failure-modes/02-audit-loop.png": {
    "width": 2736,
    "height": 1134,
    "blurDataURL": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAAAwAwCdASoYAAoAPt1cpkyopSOiMAgBEBuJZwAAQsvZym4AAP7yLtQPvHaDZdbpZv8EBjHV0ynCoHvuI23kB5iqtRQAAA=="
  },
  "/images/blog/2026-12-14-software-dev-lifecycle/01-lifecycle-loop.png": {
    "width": 1406,
    "height": 1908,
    "blurDataURL": "data:image/webp;base64,UklGRpoAAABXRUJQVlA4II4AAABwBQCdASoYACEAPtVWokyoJKMiNVv4AQAaiWUAAFxbPL9fE64Ovhm8GpzGRJmZqzIcwfwAAP72CbJqdbt5PdWVV0bNqB02rhkCO4fEk3xlyEgCQvZJSXB/2ySgNbQYwVNFzH09XTz8LzbQ4vRJoqauNbUV6SJ4903knNVYEk53quGFXeOiW4WT/TPKAAAA"
  },
  "/images/blog/2026-12-14-what-is-command-line/terminal-shell-layers.png": {
    "width": 2123,
    "height": 1235,
    "blurDataURL": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAABwAwCdASoYAA4APt1apkyopSOiMAgBEBuJZUwAADdX/fpHCTgA/vC9lgchX56xJiTOT1nMzxuCT/uBI6uiQr0FABvG8It5WA7rWLrK3iHJv9AA"
  },
  "/images/blog/2026-12-14-what-is-git/git-mental-model.png": {
    "width": 2163,
    "height": 1248,
    "blurDataURL": "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAADQAwCdASoYAA4APt1apkyopSOiMAgBEBuJZwAAUqtr+eDNF/RrQgAA/vIzPgdjG906pMgbXKhrFnvflwEBTMHLgjfgc6MyoYe51XImL/74FMlQ4AA="
  },
  "/images/blog/2026-12-14-writing-for-agents-meta-skill/cover.png": {
    "width": 1672,
    "height": 941,
    "blurDataURL": "data:image/webp;base64,UklGRogAAABXRUJQVlA4IHwAAABwBACdASoYAA4APt1apkyopSOiMAgBEBuJYwDCgywBrhSrD9CyGi3pr1itAAD+6yUFxGPvwh9peBP10f9Zu6pbI3RtgPhVEg6v2+kvtNqFSGxWPwp904Cr1YtWxqjB64SWBKZshlZkbB6RjV8OTnAp0xaF6cigCeqBBgAA"
  },
  "/images/blog/2026-12-14-writing-for-agents-meta-skill/draft-to-v2.png": {
    "width": 1672,
    "height": 941,
    "blurDataURL": "data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAADQAwCdASoYAA4APt1cpkyopSOiMAgBEBuJQAALUeuWT08fZYZSYgAA/tYT73L5sh+kDGORsD23uiCY0W2+NoQMRM9t9DjzNen7nOFL4ZomifSSbdovPsTdnIVSuoIKuKNfpSQ35yqQD3L4LGmIK9s4GVGgVu0W7KfRLxgQAAA="
  },
  "/images/blog/2026-12-14-writing-for-agents-meta-skill/information-hierarchy.png": {
    "width": 1672,
    "height": 941,
    "blurDataURL": "data:image/webp;base64,UklGRoAAAABXRUJQVlA4IHQAAABQBACdASoYAA4APt1apkyopSOiMAgBEBuJYwAIEAPaHzj3t1AMuenTxJYAAP7riPRcUYE22RvEyufIP+DaxExNcvmt6UxXMx/Nc8C9xoSWrDklk9nYbuYnTQffWGm4/zUAHn5xKCsQhFigtbSojIIxWtAgAA=="
  },
  "/images/blog/2026-12-14-writing-for-agents-meta-skill/skill-anatomy.png": {
    "width": 1672,
    "height": 941,
    "blurDataURL": "data:image/webp;base64,UklGRoQAAABXRUJQVlA4IHgAAADwAwCdASoYAA4APt1apkyopSOiMAgBEBuJQBfnBBmbROsz24O9O3gAAP7gx/wrqth8XjxUa9WxRtya829X8I76ToqOrspfE8x34ggUe6d84rhk7Iaig5aX6VzY96NkecnXWZfaFcWun30oBkpeGEZHuhphqMlVAAA="
  },
  "/images/blog/2026-12-17-geo-content-planning-answer-focused/01-topic-cluster.webp": {
    "width": 1922,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAACwAwCdASoYAA4APt1apkyopSOiMAgBEBuJZACdACHfLaobiTIAAAD+6t5p4tb0zy9iZ6uRSJ2IGNSqmESyCuBK5yvA6B3vYsSnxPxdhU3fXZIAAAA="
  },
  "/images/blog/2026-12-17-geo-content-quality-editorial-standards/01-editorial-review-flow.webp": {
    "width": 1922,
    "height": 1122,
    "blurDataURL": "data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAACwAwCdASoYAA8APt1cqUyopSQiMAgBEBuJYgC7DBKwSghnihT9AAD+77OCkrZDNTuDu2rTfzol/KBiLqXjo1PcFTIAL9GrQa35J6PGHCYQGNkoxFjeIonhz8GqFAAA"
  },
  "/images/blog/2026-12-17-geo-generative-search-landscape/01-rag-pipeline.webp": {
    "width": 1922,
    "height": 1082,
    "blurDataURL": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAADQAwCdASoYAA4APt1cpkyopSOiMAgBEBuJQBOgBDwI7hJ88HNaaAAA/urTPl0jPlZRslaVrmDoUmg5Mq9HYFE8TqDPG8DRFPJlNHgB/cEKAAAA"
  },
  "/images/blog/2026-12-17-geo-governance-advanced-practice/01-geo-governance-framework.webp": {
    "width": 1922,
    "height": 1122,
    "blurDataURL": "data:image/webp;base64,UklGRnwAAABXRUJQVlA4IHAAAAAQBACdASoYAA8APt1apkyopSOiMAgBEBuJYgCdEf/gPJD0N2OB/94AAAD+59c6Bp4SmGJJVFGuA2FaPgXTxnF+QG7nTrsqVYQkSP+wk2A+0VKg4FWNej/0+6I/3FzhLbztp/6X9NdzEQlHI/XywAAA"
  },
  "/images/blog/2026-12-17-geo-measurement-experimentation/01-geo-measurement-system.webp": {
    "width": 1922,
    "height": 1122,
    "blurDataURL": "data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAABQAwCdASoYAA8APt1apkyopSOiMAgBEBuJQBOgA9CczijoAAD+6y0c9K6DlcTl8Y6ewZy0OdxVOm7qwZqYl8s81ApY9OAM71Q3C7jcD9cVdG7vcKenK9xXPqvtCGmQAAA="
  },
  "/images/blog/2026-12-17-geo-optimization-deep-guide/01-geo-pipeline.webp": {
    "width": 1922,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAACQAwCdASoYAA4APt1apkyopSOiMAgBEBuJYwCdACIj4itkwKYAAP7q0j4a/oC36CuHl2Th7+oE5br0Po0nSKYaJWr+v1hNGHPI32KAAAA="
  },
  "/images/blog/2026-12-17-geo-query-research/01-query-research-workflow.webp": {
    "width": 1922,
    "height": 1082,
    "blurDataURL": "data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAABQBACdASoYAA4APt1cp0yopSOiMAgBEBuJYgCdMoEUdgY+/eOZ1g+6IAAAAP7q3Ot/zr/t3NIZGi7EpWAHml4AzK2wm8UoaXRr/x2aeL+PTpUf+YIeIA5YlL692Z0/8TBfSAAA"
  },
  "/images/blog/2026-12-17-geo-user-intent/01-intent-to-page.webp": {
    "width": 1922,
    "height": 954,
    "blurDataURL": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAABQAwCdASoYAAwAPt1apkyopSOiMAgBEBuJYgCw7CB/agVPwAD+xxovBS+R9CXjqMifIIAhqOuLNezw9NpBTXClQOwbtwqVp6yPf+cfAAA="
  },
  "/images/blog/2026-12-17-prompt-plan-agent-workflow/01-prompt-to-plan-loop.webp": {
    "width": 1922,
    "height": 1514,
    "blurDataURL": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAACQAwCdASoYABMAPt1cqE6opKOiMBgIARAbiWMAx+QQ3WC5i4qAAP7q5vsveinMYDBg+TaAm/a4XAwaJu1QoY1CErgC4N+XwAAAAA=="
  },
  "/images/blog/2026-12-17-seo-search-engine-basics/05-search-pipeline.webp": {
    "width": 1922,
    "height": 1642,
    "blurDataURL": "data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAACwBACdASoYABUAPt1cqU6opKOiMBgIARAbiWwArC/UgOjR6f3y/M1J6wgwuXMAAP7q5xS5An8z26FGdJV6XzO0MHtdZ8maAV75EjZ0kG9wY+qU+ZE9Q0wlZTaEiiYJEo6o69Ur7RPbyZPCdnkV8bb7Cf7IKsVuLeZAgiAaqAA="
  },
  "/images/blog/2026-12-17-seo-search-engine-basics/06-troubleshooting-funnel.webp": {
    "width": 1922,
    "height": 1122,
    "blurDataURL": "data:image/webp;base64,UklGRnIAAABXRUJQVlA4IGYAAADwAwCdASoYAA8APt1apkyopSOiMAgBEBuJZgC06CB/hZKlPN2loa8AAP7V3xO3DAL5hDbw8l0d2WRFh9GSA994fhC9xf8pcClR56sPmz0qNcqgFup05caQ1LKa9GoQ21LDv5QAAAA="
  },
  "/images/blog/2026-12-17-seo-technical-foundations/01-seo-four-gates.webp": {
    "width": 1922,
    "height": 1434,
    "blurDataURL": "data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAADQAwCdASoYABIAPt1kp1AopSMiqAqpEBuJYgCnFBBe8W1G5ixTvgAA/ufuQjrQbhszpuyw0lUTlnC6W3uPnqnLjJRcixR33v8KBl3krUDDlecR69e5ksHW44YrgxsEFhHw/XM0/ClUkQbRkLLBtvzNeqYHAAAA"
  },
  "/images/blog/2026-12-17-seo-technical-foundations/02-robots-noindex-trap.webp": {
    "width": 1922,
    "height": 942,
    "blurDataURL": "data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAADwAgCdASoYAAwAPt1cpkyopSOiMAgBEBuJZQC7AC0kAAD+79Et2yMvTOssg8hsHz5by4A0OkCyg4LDZA3bJuIA"
  },
  "/images/blog/2026-12-17-seo-technical-foundations/03-entity-graph.webp": {
    "width": 1922,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAABQAwCdASoYAA4APt1cpkyopSOiMAgBEBuJQBOgBD3kUVWgAAD+6s42pcoWqLWKWcCJLwBXBUnVlaPnIPZCChTuOUHgWFBQR7F8VevxoPqDwAAA"
  },
  "/images/blog/2026-12-17-seo-technical-foundations/04-pagerank-link-equity.webp": {
    "width": 1922,
    "height": 942,
    "blurDataURL": "data:image/webp;base64,UklGRnIAAABXRUJQVlA4IGYAAACwAwCdASoYAAwAPt1cpkyopSOiMAgBEBuJZgCdACKUpacXiDzGwAD+50UICeZS9+0Q8/4GESdjoO0eYMWPSexK+kjJdMpi/JYmQH4aLpX+Z0xZYgQ6b9XS3itrVrRmeYwSqlgAAAA="
  },
  "/images/blog/2026-12-17-seo-technical-foundations/05-link-domains.webp": {
    "width": 1672,
    "height": 941,
    "blurDataURL": "data:image/webp;base64,UklGRsAAAABXRUJQVlA4ILQAAACwBACdASoYAA4APt1apkyopSOiMAgBEBuJZgCdMoAltBWrxZSM9ktnRjBaCAoAAP7WuVuD++tzwT/wWXsYqYqkGhkp9dwiUl6cZq3xvzk6mTCpF5vda+5LxOtNmk9K+L2YjyvNoqSTdVG6PaaEQXvVp9tEv8PaAUjeI9/ul1gcMuqbTzA4NtzX268WpExayKMirUvzDYd7JmTJtCLHo4LR7yguJ7t5u8OXekacyAv6wWsgAAA="
  },
  "/images/blog/2026-12-18-advanced-seo-action-planning/01-seo-workflow.webp": {
    "width": 2402,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAABwAwCdASoYAAsAPt1apkyopSOiMAgBEBuJYwCdACHfBI9R0QAA/u/SFHJwB3+KAr7nLRgRbx3A8kD76w9CW2mwkJlnzQpk6086+AAA"
  },
  "/images/blog/2026-12-18-advanced-seo-action-planning/cover.webp": {
    "width": 1024,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRrwAAABXRUJQVlA4ILAAAAAwBQCdASoYABgAPt1ipk6opaMiKA1REBuJQBUgAqADHFDH4GcT9Jj3Qt7BeM/fWkzMgAD+6yWw6lOnxRDEvpV1hgITgmxMxxvjkD2NAeGZIdLgjPMrVFkEkq32qD21xWAV+c6xVXSIeXotO/j5yR+WyyNfwONZtfAUtaSz6YoyUZn63xO4Xd1khORq6HoZPbiOBLTdeugc8PYiIjj5LV7HFqXi96fWRn1qhulMkCpkAA=="
  },
  "/images/blog/2026-12-18-advanced-seo-large-site-seo/01-seo-workflow.webp": {
    "width": 2402,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAABwAwCdASoYAAsAPt1cpkyopSOiMAgBEBuJYwCdACHfBI+f1wAA/u/SCEz4PA3F/lgqUMtTNLPRcpameoxIxIMYN4veplubjBUgAA=="
  },
  "/images/blog/2026-12-18-advanced-seo-large-site-seo/cover.webp": {
    "width": 1024,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRr4AAABXRUJQVlA4ILIAAAAwBQCdASoYABgAPt1iqE+opSOiKAqpEBuJQBUgAqADHFDH4GcGPEeXi+s3GXoHDyUEAAD+6yWw6lOnxRDEvk+HdL1rihuR2gNvDSVtjwSk7gziNUf9okWQSSrfaoPbXFYBX5zrFVc/JSou3+yJvU/YAjDyKtnBJHZiMMQC4c1fgzwSdAx607Gp/d2jGZBGTdCGY1b6cyT7+kxPJ9hde414Ngn0AqrmOKUlJiMtjmr0AAAA"
  },
  "/images/blog/2026-12-18-audience-research/01-seo-workflow.webp": {
    "width": 2402,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAABwAwCdASoYAAsAPt1apkyopSOiMAgBEBuJYwCdACHfBI+f1wAA/u/SFHJwB3+FzmPe+rxLoNV8zsG+PhcUf1pDtEEa/P4RfT1SAAAA"
  },
  "/images/blog/2026-12-18-audience-research/cover.webp": {
    "width": 1024,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRr4AAABXRUJQVlA4ILIAAAAQBQCdASoYABgAPt1iqE+opSOiKAqpEBuJQBUgAqADHFEf5FkP8JjQThj913Tb0V3gAP7rJbDqU6fFEMS+lpRG0Vr4Vlbg/mdICL0t3HCi6sj7ELXEguLIJJVvtUHtrisAr851iqufkpUXb+8/DkYcQV1y4GXXqiZoiuI8E5fgzwVv5xtVkxSIWEjhf2pZ4sB9EtOcp0qWjps7N+H0VoZuqreVKzCrZRkqkpMRlsc1egAA"
  },
  "/images/blog/2026-12-18-brand-authority-brand-visibility-trust-reputation/01-seo-workflow.webp": {
    "width": 2402,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAABwAwCdASoYAAsAPt1cpkyopSOiMAgBEBuJYwCdACHgSyT4JAAA/u/VR433cW2ic6CeLa+bM6E55Gdg3x8LlOd8zBtz3axD94glYLbzr4AAAA=="
  },
  "/images/blog/2026-12-18-brand-authority-brand-visibility-trust-reputation/cover.webp": {
    "width": 1024,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRsAAAABXRUJQVlA4ILQAAAAQBQCdASoYABgAPt1ipk6opaMiKA1REBuJQBUgAqADHFEeajgvxPT4d9gvGfvrSZmQAP7rJbDqU6fFEMS+lpRG3B2b7Pga1NB/RjAzoOq1f5bzGJxmwJ/XVfltIsJ86p+RADj/wem9a1fM5uvGF8sNS1mL3Rk+/G83bQHtXVC6YoyUZn63xO4Xd1khORq6HoZPbiOBLTdeugc8PYiIjj5LV7HFqXi96fWRn1qhulMkCpkAAAA="
  },
  "/images/blog/2026-12-18-business-goals/01-seo-workflow.webp": {
    "width": 2402,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAABwAwCdASoYAAsAPt1apkyopSOiMAgBEBuJYwCdACHfBI+f1wAA/u/SFHJwB3+FzmPe+rxLoNV8zsG+PhcUfwtwzeIFJOtPOvgAAA=="
  },
  "/images/blog/2026-12-18-business-goals/cover.webp": {
    "width": 1024,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRr4AAABXRUJQVlA4ILIAAAAQBQCdASoYABgAPt1gpk6opaMiKA1REBuJQBUgAqADHFDH4GcT5+h2/KNTLpyvjUtwAP7rJbDqU6fFEMS+lXWGM/FjeX6r4Dbw0lbY7tHCnMRC5tqx76r8tpFhPnVPyIAcf+D03rWr5nN14wrDkEg+MCtgfqOgNV0y9Tqf2mKMlGZ+t8TuF3dZITkauh6GT24jgS03XroHPD2IiI4+S1exxal4ven1kZ9aobpTJAqZAAAA"
  },
  "/images/blog/2026-12-18-content-creation/01-seo-workflow.webp": {
    "width": 2402,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAAAQAwCdASoYAAsAPt1apkyopSOiMAgBEBuJYwCdADBhegAA/u/Y00pkpUHBCv97WsFxKuatJPiA41XzOwb4+Fxa7oMSr6yhMCKMWqyQAAA="
  },
  "/images/blog/2026-12-18-content-creation/cover.webp": {
    "width": 1024,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRr4AAABXRUJQVlA4ILIAAAAwBQCdASoYABgAPt1iqE+opSOiKAqpEBuJQBUgAqADHFEpV6BsXCt2J0/2SU/7IzgGAAD+6yWw6lOnxRDEvlFsg4F+nut7oqu7sS0ypdAB3BnEao/7RIsgklW+1Qe2uKwCvznWKq5+SlRdv60WYzlsPGanYY2ujUDnAQLYCS7TFGSjM+FtKOprm0KXnwIA5MrfsHXS6ENZ+p5ovBH2F17gX6x/f6+v+JVxTe/oVTI+wAAA"
  },
  "/images/blog/2026-12-18-content-maintenance/01-seo-workflow.webp": {
    "width": 2402,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAAAwAwCdASoYAAsAPt1apkyopSOiMAgBEBuJYwCdADBr/eQAAP7v2NNKZKVBkrVVMAyP++K4VeIDjVfM7Bvj4XJpoj0c4dF5fDbjBUgA"
  },
  "/images/blog/2026-12-18-content-maintenance/cover.webp": {
    "width": 1024,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRrwAAABXRUJQVlA4ILAAAADQBACdASoYABgAPt1ipk6opaMiKA1REBuJQBUgAqADHFD1Cj4j/J6R8efj/OtkAAD+6yWw6lOnxRDEvk/a9hYQLyp1qmLCZLGOUNHBTrKVZSxt0LIJJVvtUHtrisAr851irFdgitkebLyqconimkWMdudbv9rhOeh1InrMxyvx0M7kUotouQAVWizJK49Zk9ToG+JUP3r/v+UwYN4+IfN+QHebxjDXsxnuQj7tXlrgAA=="
  },
  "/images/blog/2026-12-18-content-optimization/01-seo-workflow.webp": {
    "width": 2402,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAABwAwCdASoYAAsAPt1cpkyopSOiMAgBEBuJYwCdACHfBI9R0QAA/u/SCEz4PA3GADPVn9YgpLIANgkD76w9CW6e80xwNu9GDtRNVkgA"
  },
  "/images/blog/2026-12-18-content-optimization/cover.webp": {
    "width": 1024,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRrwAAABXRUJQVlA4ILAAAADwBACdASoYABgAPt1kp1AopSMiqAqpEBuJQBUgAqADHFCwlRA7Msf/ElMz3BZwNZwA/uslsOpTp8UQxL5Ph3OKMTmAwHpUQIHTdLVHg4d40a/wo/REXDHZ6TqPiHu6AEsAzpVJO11U3GO/GODXjzHEFdQCWRlMNNJPyBI0pKAvd8K3ZyIxx+zJK5/NNrJdvtXzZ9OZJ9/G6S/9FaGboGNWioEc2QLxLuT2ke6csgAAAA=="
  },
  "/images/blog/2026-12-18-content-planning/01-seo-workflow.webp": {
    "width": 2402,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAABwAwCdASoYAAsAPt1cpkyopSOiMAgBEBuJYwCdACHfBI+f1wAA/u/SCCvABUKA+40YvN08Ve2WONgM7yYtm7yBZQyg9YESva4ZwAAA"
  },
  "/images/blog/2026-12-18-content-planning/cover.webp": {
    "width": 1024,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRrgAAABXRUJQVlA4IKwAAABQBACdASoYABgAPt1ipk8opaMiKA1REBuJQBZbAqADHFElb30hpZ3+3mYAAP7rJbDqU6fFEMS+UWyDgKgNIYTIpaVM4UaQi2/PhyKhcEyX+9iyCSaJ19XZINoAN1spdLzvXkNPYj6/+vyXAXhkW51u/2uE17aI2fELRK8+NdHwdPrTjarADQKbFio+wGPw+yqKLyHfxS+oexgmNwsuyt0mJ6yM+tX6PdOWQAAA"
  },
  "/images/blog/2026-12-18-crawling-and-indexing/01-seo-workflow.webp": {
    "width": 2402,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAABQAwCdASoYAAsAPt1apkyopSOiMAgBEBuJYwCdACHfBI+gAAD+79IUcnAHf4oCvuctGBFvHcDyQPvrD0J/rcPdKihWYH8YRmEghClIAAA="
  },
  "/images/blog/2026-12-18-crawling-and-indexing/cover.webp": {
    "width": 1024,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRroAAABXRUJQVlA4IK4AAAAwBQCdASoYABgAPt1kqlEopSOiqAgBEBuJQBYfAqADHFExf62jVrcWklrH0ZsKsWOwAAD+6yWw6lOnxRDEvpaURk0GKo2N/kWCDCOR17QGci6vf+FH7a6Lhjs9J1HxD3nACKx/4ykna6qbjIBHDF71RDAmvFy/lPqhBsghuu6tTOroh/stkoArp0+frPmBev9rOaey8YwJA99hde4aweRAx4CEZSrim6qgXqrOAAA="
  },
  "/images/blog/2026-12-18-data-structures-algorithms-one-hour-guide/01-dsa-landscape.webp": {
    "width": 1922,
    "height": 1082,
    "blurDataURL": "data:image/webp;base64,UklGRoQAAABXRUJQVlA4IHgAAAAwBACdASoYAA4APt1apkyopSOiMAgBEBuJagCdMoR3Ff/gNojrARPm1gAA/urnxG6a3BBuRjpFJq5n0gUC82N02IGt5MFAiakpA/w8nGgIUC/6YrXMZIKzJRMvkX5unBssyhkv3gN5ybKu3ZKCauCJOZxLW3CVcAA="
  },
  "/images/blog/2026-12-18-data-structures-algorithms-one-hour-guide/02-graph-algorithm-decision.webp": {
    "width": 1922,
    "height": 1082,
    "blurDataURL": "data:image/webp;base64,UklGRnIAAABXRUJQVlA4IGYAAABwAwCdASoYAA4APt1cpkyopSOiMAgBEBuJZAC7Ef/gUIQGMWAA/u7xHzl/Gr/QeHKMvQ34bLlzRTf9W0lnJL+I+Axe76+7KHznzTIM5DuZEHBZCKglXalXCatseXsthJ9WmZINoAA="
  },
  "/images/blog/2026-12-18-data-structures-algorithms-one-hour-guide/03-sorting-quadrant.webp": {
    "width": 1922,
    "height": 1082,
    "blurDataURL": "data:image/webp;base64,UklGRn4AAABXRUJQVlA4IHIAAABQBACdASoYAA4APt1apkyopSOiMAgBEBuJQBdioQc/+A7twADmO/cGaeGQAP7q58sXKswo5QRhNWsBEg+Yf4SbPixFwEX/LKQYrCh5PXUhOXTWKA13iwi+0RVUEps75maFDMZBitPHuvmybpFQ42VpUAA="
  },
  "/images/blog/2026-12-18-data-structures-algorithms-one-hour-guide/cover.webp": {
    "width": 1254,
    "height": 1254,
    "blurDataURL": "data:image/webp;base64,UklGRuIAAABXRUJQVlA4INYAAAAwBQCdASoYABgAPt1orFEopaQiqAgBEBuJQBOgAif9eVU8KAVLAEXrP15qihqs+XVIAAD+1hX0fGN7dHHb8rkb0qkZssGJBOVgBLUVUyUmS44a4TuNagABTw2suH1yBNcm17Llkwi+JRWjdhrdK4dHqwt+dN6AXr2FEtK0mTOoT1bsosj77vuPsUV059++niFl8ELVjni3evbWpB/aKi1I/4NuHDAQ6zR3HqrrA4CZGlh4NglbTeK03Xu6pHMYLCqK8iI5nncxvyvtm/5x6Cl2ZjH8AAAA"
  },
  "/images/blog/2026-12-18-database-systems-one-hour-guide/01-db-design-pipeline.webp": {
    "width": 1922,
    "height": 1082,
    "blurDataURL": "data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAABwAwCdASoYAA4APt1cpkyopSOiMAgBEBuJYwCdEf/gPN48zSAA/uCJfX3ADh1jdOVUM0/W3vBWwYGPz+9jWVPtoEoI/TtCOTupnHheGPY+mxLGBNS3cRefjtGvsAAA"
  },
  "/images/blog/2026-12-18-database-systems-one-hour-guide/02-three-schema.webp": {
    "width": 1922,
    "height": 1082,
    "blurDataURL": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAADQAwCdASoYAA4APt1apkyopSOiMAgBEBuJQBdnKAAeJarJXslTosAA/ufuQoewKkn0ogTkmx2YQDBuBEi6FERnCAjAMYeDyN7P5uMUAAA="
  },
  "/images/blog/2026-12-18-database-systems-one-hour-guide/03-transaction-concurrency.webp": {
    "width": 1922,
    "height": 1082,
    "blurDataURL": "data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAADQAwCdASoYAA4APt1apkyopSOiMAgBEBuJQBadBFFL6R0RKBzbsgAA/urc8Q0u2l5VPSTYzlvdW8L47t3Po+cur5Ekq+w4J4AORkwNV3B/B7YHZJADCd6cN9VqFiM/VIwBbyyijAygAA=="
  },
  "/images/blog/2026-12-18-database-systems-one-hour-guide/cover.webp": {
    "width": 1254,
    "height": 1254,
    "blurDataURL": "data:image/webp;base64,UklGRvAAAABXRUJQVlA4IOQAAACwBQCdASoYABgAPt1kp1AopSMiqAqpEBuJQBWGZfyzYXgLX2+gBC6dTWV5GdySuUBUJgvymcAA/t+CUZOX8WnYbxpuq8AVcfayiWD8a59x8ZVIrNtKl96ozHIp9MZtVCNR/6OSte7NamPKHStqxPeRj0+GNqDUjHJvxjg8lQ35yNI0+tLRB5FiD0SY4zBzcKXTYT2BSfYtaPkFazMVpI7uKPn94I6eAF35UnAm9f914SKtVTEnnre6XJDRnzJIKQDQyLQpESESh63cYeEnDluQbzfi6YcYuu9EW2vFoPlAGygAAAA="
  },
  "/images/blog/2026-12-18-git-for-ai-agent-users/01-git-save-loop.webp": {
    "width": 1939,
    "height": 1099,
    "blurDataURL": "data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAAAwBACdASoYAA4APt1apkyopSOiMAgBEBuJQBdhgjQGKym4dH7d/y2SMAAA/u2WwFSooW/77nB5+5PaMioPohW8bfoA/Ke2bUyeV3COY29yIQdToSwBygxgXNn9TUn8JxgUSHSnxQuQAA=="
  },
  "/images/blog/2026-12-18-git-for-ai-agent-users/cover.webp": {
    "width": 1254,
    "height": 1254,
    "blurDataURL": "data:image/webp;base64,UklGRggBAABXRUJQVlA4IPwAAAAwBgCdASoYABgAPt1kqE+opaOiKAqpEBuJQBOmcj9BGgOVQMM+JEmag/Z5PYfG3T3NH2DHXdQpoMgAAP5ogtPCa6TZdiAl2yBjKBeBfVPGKNxpNDi/SWh7FIVj6GC58ovRZUp0FT1u7Gy64mcGFtWqVjucFd7ZaBZ18bS1mkyHy4O4dAN/gjbh1KHwf4bQp0K1zs+Ljv9R+sI/XbWW8OiwDaqbOcXcS6cyqM/t/B8glrXMueR/XJDrFWhO8LdnP9OHQ456Riv819lpdH2v6i7dGtnRJFFrbsKuYRBrEp9LXI9f17djb6msyI3Z2ptpMWr2/p6xMYoAddwoAAA="
  },
  "/images/blog/2026-12-18-hooks-cron-webhook-feishu-inquiry/01-trigger-sources.webp": {
    "width": 1939,
    "height": 1099,
    "blurDataURL": "data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAAAQBACdASoYAA4APt1cpkyopSOiMAgBEBuJZAC7Ef/gO+uHx5KiXy7rgAD+7abp+UQYK4gpsOFAZXRwcIZR/LypUGQSvb8Ptwq+RyKC7BQq7fOQSG7P+zE0ylTIIkrI9EKRZvHDuwWAAA=="
  },
  "/images/blog/2026-12-18-internal-linking/01-seo-workflow.webp": {
    "width": 2402,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAAAQAwCdASoYAAsAPt1apkyopSOiMAgBEBuJY2llRgAVBAAA/u/Y00pkpzPfZ6asTdteW5V34WI22KTPqlSchOxKfqZN0PD+ysm3c1JBJAA="
  },
  "/images/blog/2026-12-18-internal-linking/cover.webp": {
    "width": 1024,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRrgAAABXRUJQVlA4IKwAAAAwBQCdASoYABgAPt1gpk6opaMiKA1REBuJQBUgAqADHFDJpwzpKyUb7V3P2EoeTrdmAAD+6yWw6lOnxRDEvpZLWEEwMbLbkblLcU7hn0GyI1R/2iRZBJKt9qg9tcVgFfnOsVV0iHl6LT1wxO+BaiGBNeXgV9xLjKrTFGSjM/W+J3C7uskJyNXQ9DJ7cRwJabr10Dnh7EREcfJavY4tS8XvT6yM+tUN0pkgVMgA"
  },
  "/images/blog/2026-12-18-keyword-discovery/01-seo-workflow.webp": {
    "width": 2402,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAABwAwCdASoYAAsAPt1cpkyopSOiMAgBEBuJYwCdACHfBI+f1wAA/u/SCCvABUJ0qz+sQUlkAGwSB99YehNU0LNvlA4exj4wqSAAAA=="
  },
  "/images/blog/2026-12-18-keyword-discovery/cover.webp": {
    "width": 1024,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRroAAABXRUJQVlA4IK4AAAAQBQCdASoYABgAPt1iqE+opSOiKAqpEBuJQBUgAqADHFEliIRCLK6Y1zFtUC55bKgAAP7rJbDqU6fFEMS+lpDMVA0dE5c9NDQnLVHg4d40a/wo/bXFkEkq32qD21xWAV+c6xVXPyUqLt/2cv5YVrqAlT8JNk6AoN2dJ6uCUiydwvGGuPROZR4lRX+ouW09Mn7ncE95bOCtn0VoZuqreVKgRzZAvEu5PaR7pyyAAAA="
  },
  "/images/blog/2026-12-18-keyword-evaluation/01-seo-workflow.webp": {
    "width": 2402,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAABwAwCdASoYAAsAPt1cpkyopSOiMAgBEBuJYwCdACHfBI+f1wAA/u/SFHJwB3+FzmPe+rxLoNV8zsG+PhcUf1pDtEEa/P4RfT1SAAAA"
  },
  "/images/blog/2026-12-18-keyword-evaluation/cover.webp": {
    "width": 1024,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRsAAAABXRUJQVlA4ILQAAAAwBQCdASoYABgAPt1iqE+opSOiKAqpEBuJQBUgAqADHFEf5FkP8J3MckQixMyKeJgUAAD+6yWw6lOnxRDEvpaURtwmPFnF5ROGBNEljHLu0+w+SVYsB933iyCSVb7VB7a4rAK/OdYqrn5KVF2/u0TpMqD4abJ2LS8On7ensyXM+2o7E0FyACyagStpl58xQG12V6VnKxvAt4dtxcYgb5O72bR4Xc313pJ6+8xn4XXXQutgAAA="
  },
  "/images/blog/2026-12-18-keyword-mapping/01-seo-workflow.webp": {
    "width": 2402,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAACQAwCdASoYAAsAPt1apkyopSOiMAgBEBuJYwCdACHgSXHjF+ggAP7v0hXkPpqt64KgQkxLFbbD2zK2LHetev5pgwRV9LWrpEfAAA=="
  },
  "/images/blog/2026-12-18-keyword-mapping/cover.webp": {
    "width": 1024,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRr4AAABXRUJQVlA4ILIAAAAQBQCdASoYABgAPt1kp1AopSMiqAqpEBuJQBUgAqADHFEeajgCwnUc0V0bS377e/MAAP7rJbDqU6fFEMS+lpDM5gbM1jJawc9SDG+LWmavf+FH6Ii4Y7PSdR8Q93QAlgGdKpJ2uqm4x34yZleMPEFdt82BR0KGuIBdrfL5TeQx1cF4idgbIYjVocG2fmBwLlFCPUJp7LxjBa435O72bxva1dbuRv1BiMU3v6FUyPsAAAAA"
  },
  "/images/blog/2026-12-18-local-seo-local-presence-reputation-visibility/01-seo-workflow.webp": {
    "width": 2402,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAABQAwCdASoYAAsAPt1cpkyopSOiMAgBEBuJYwCdACHfBI+gAAD+79IUcnAHf4oCvuctGBFvHcDyQPvrD0J/rcPdTJuh4cn4wjMJBCFKQAA="
  },
  "/images/blog/2026-12-18-local-seo-local-presence-reputation-visibility/cover.webp": {
    "width": 1024,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRrwAAABXRUJQVlA4ILAAAADwBACdASoYABgAPt1kqlEopSOiqAgBEBuJQBYfAqADHFEgsrf1trDh7HMFeA1nbAAA/uslsOpTp8UQxL6WRphrErVgaNxsICGQDkde0BnIur3/hR+iLshMjdHPTskGrAH3KwECHcTgaRJs+3XM8K1jnGt5v4S8YLlcOIjTL+HgAeZ3CjZ5+NT+7tWjsBknhLRUT7UdHv43SX/orQzMLBwy8ZhZGUq4puqoF6qzgAAAAA=="
  },
  "/images/blog/2026-12-18-markup-maintenance/01-seo-workflow.webp": {
    "width": 2402,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAAAQAwCdASoYAAsAPt1cpkyopSOiMAgBEBuJYwCdADBhegAA/u/Y00pkp0GyVqqmysFxKuatJPiA41XzOwb4+FxSMTmXk4dFOjbS6FKQAAA="
  },
  "/images/blog/2026-12-18-markup-maintenance/cover.webp": {
    "width": 1024,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRroAAABXRUJQVlA4IK4AAADwBACdASoYABgAPt1ipk6opaMiKA1REBuJQBUgAqADHFDoR/7cyV9ZZ498T9D9HgAA/uslsOpTp8UQxL6W7kwrjqEOsY36d5mdB03rXBQEP7cv1piyCSVb7VB7a4rAK/OdYqrpEPL0WnXVS9stMPXQv+XgXbrs2RPKbyGOrg81+Sv28A0CmxdLtSz8qAPoloVf00k93siqDipcYlsVe38PbOGvZjPchH3avLXAAAA="
  },
  "/images/blog/2026-12-18-page-elements/01-seo-workflow.webp": {
    "width": 2402,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAAAwAwCdASoYAAsAPt1apkyopSOiMAgBEBuJYwCdADBr/eQAAP7v2NNKZKdBsla2DjOQO3M+4hOvZyABsEgffWHoTsVz5Ha57weN7kivgAA="
  },
  "/images/blog/2026-12-18-page-elements/cover.webp": {
    "width": 1024,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRsAAAABXRUJQVlA4ILQAAAAQBQCdASoYABgAPt1kqlCopSOiqAgBEBuJQBUgAqADHFDMtdAf+LiJl/SydwFgpdIAAP7rJbDqU6fFEMS+lXWFChXlSPBXq7eo2j9zPXJ5v93oJBaZq+OBjVt0LIJJVvtUHtrisAr851iqukQ8vRbEdRutTC8fo1LZG6mE3taJJecqQVXGIk9kI6WPcchQvoC0jJuhDMddTmW0Vr4qf32F1YUbpZUqBHNkC8S7pA8+7VnAAAA="
  },
  "/images/blog/2026-12-18-rag-agent-knowledge-base/01-rag-overview.webp": {
    "width": 1922,
    "height": 1082,
    "blurDataURL": "data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAAAwBACdASoYAA4APt1apkyopSOiMAgBEBuJZACdIDZDA30i5rUPCCsE01gA/uDE5sTWRXNX/MMBKViALcxF6J7UHwRSIUOZWgsxWiulCSTL+owBWQSOJEBv2rZc9IwQKjdHOAAA"
  },
  "/images/blog/2026-12-18-rag-agent-knowledge-base/02-query-rewrite-context.webp": {
    "width": 1922,
    "height": 1082,
    "blurDataURL": "data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAAAQBACdASoYAA4APt1apkyopSOiMAgBEBuJQBOgBCuR9ESKIQDpMqD4oAD+4MTSFlWB0j3GmJZAFEjmVfhOM35Q9vnQSYEZRF9M7c9cn/f0/5xCScP9883FEq7RJ1nQIBmlwYAA"
  },
  "/images/blog/2026-12-18-rag-agent-knowledge-base/03-rag-phases.webp": {
    "width": 1922,
    "height": 1082,
    "blurDataURL": "data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAACQAwCdASoYAA4APt1apkyopSOiMAgBEBuJYwC0+f/gWl7t9HeAAP7vcc1kH7Utucxv3saswW0iwTJV6rsX5AKYunQclo5HAeRsQl91nwfyOP1hphDlOzgAAAA="
  },
  "/images/blog/2026-12-18-rag-agent-knowledge-base/cover.webp": {
    "width": 1254,
    "height": 1254,
    "blurDataURL": "data:image/webp;base64,UklGRiIBAABXRUJQVlA4IBYBAAAQBgCdASoYABgAPt1ipk6opaMiKA1REBuJZACsL9TK6jKxtRI2zTRewk91awrzCwVJhJ7NgYX7cgAA/uqY4DmRyUKapJy9wIJFqxOsv0hPfzJSqHW3flWhOY5Q5eHclPyUAfE9CmMvuy/FWbmUTaS8JGRuEy+dFp47GvxqKvNM2zm101fWtdGodSZGOh9wCKqQTIAt5w3Es1AF667yyY2oNARYpgfkVnHg2AaoJMum69SStFtt10neItpH59ovyoB3d0N/UOEQaOuJXkJTeEu2qYagmQ1LWMpLdMmok0zeYx8+TT5mbP/h7qP3t5pt0PxZlxX++8Z3OhbP+zhOkxTVTcEp/FxYNXP6dV/PRlUGy6i4kkAAAA=="
  },
  "/images/blog/2026-12-18-schema-fundamentals-structured-data-json-ld/01-seo-workflow.webp": {
    "width": 2402,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAAAwAwCdASoYAAsAPt1apkyopSOiMAgBEBuJYwCdADBr/eQAAP7v2NNKZKVBkrVVNlYLiVc1aSfEBxqvmdg3x8Lk00R6OcOi8vhtxgqQAAA="
  },
  "/images/blog/2026-12-18-schema-fundamentals-structured-data-json-ld/cover.webp": {
    "width": 1024,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRroAAABXRUJQVlA4IK4AAABwBACdASoYABgAPt1ipk6opaMiKA1REBuJQBUgAqADHFDEcD9iTOzDC7b8QAD+6yWw6lOnxRDEvpV1hQAuLAR2temFyBSEM3QdZSrKV9NdV+W0iwnzqn5EAOP/B6cAPAkGj+3Wa6b0qvyXAKYoPVMA6ppowk0fCP4G3x0M7kUotouQAtxyw1aHMh8HcgnVvH4RIViBJ3dTMg/Ol7y2DzYLnPFhL7zGe5CPu1eWuAA="
  },
  "/images/blog/2026-12-18-search-features-markup-maintenance/01-seo-workflow.webp": {
    "width": 2402,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAABQAwCdASoYAAsAPt1apkyopSOiMAgBEBuJYwCdACG6V9MFAAD+79IITPx452q/TbjdbQAtVIbbYpM+qVJyExg3lAJ4/vEErBbedfAA"
  },
  "/images/blog/2026-12-18-search-features-markup-maintenance/cover.webp": {
    "width": 1024,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRrYAAABXRUJQVlA4IKoAAAAQBQCdASoYABgAPt1ipU8opaMiKA1REBuJQBUgAqADHFDJpwzpGpqzARWprGSw52XEAP7rJbDqU6fFEMS+lktY2CATniH6vAFGZ6bmf8on+lwRnmVqiyCSVb7VB7a4rAK/OdYqrpEPL0WnUr1ruimpZGQzEd+686MeIajsTQXIAKrRZkldYXBPsMIKKEpPuFS38pgwbx8oQfWDzXxGXrn79JS4gA+oDCAAAA=="
  },
  "/images/blog/2026-12-18-seo-analytics-tools/01-seo-workflow.webp": {
    "width": 2402,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAAAQAwCdASoYAAsAPt1cpkyopSOiMAgBEBuJY2llRgAVBAAA/u/Y00pkpMYwT/q3rBcR+6fvD5ruVtsPbMrYsd+g7meQOwr7KsbEHQm0KUgAAA=="
  },
  "/images/blog/2026-12-18-seo-analytics-tools/cover.webp": {
    "width": 1024,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRr4AAABXRUJQVlA4ILIAAACQBACdASoYABgAPt1ipk6opaMiKA1REBuJQBUgAqADHFD1JJE8qgQgjwAeeMAA/uslsOpTp8UQxL6VaJLSAm7JRyig/M51/SxP5G8rOJZ3fu9bRcMdnpOo+Ie7oASwDOlUx6eaZL/sycJYv/r8lwCmKD1TAOqaaMJNHwj+Bt8dDO5FJ7LDtzd3WSE5Fa7tciE8NYS0KWTz3HsX/W+KlxiWxV7fvqh1kZ9aobpTJAqZAAAA"
  },
  "/images/blog/2026-12-18-seo-audit-areas/01-seo-workflow.webp": {
    "width": 2402,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAACQAwCdASoYAAsAPt1cpkyopSOiMAgBEBuJYwCdACHgSyT4A2wgAP7v1UeN93FtonOgni2vmzOhOeRnYN8fC4oFPTubYDBFdYt896LOAAA="
  },
  "/images/blog/2026-12-18-seo-audit-areas/cover.webp": {
    "width": 1024,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRrwAAABXRUJQVlA4ILAAAABQBQCdASoYABgAPt1ipk6opaMiKA1REBuJQBUgAqADHFD5fy2IDaxWTt+UamXTldl1fIAA/uslsOpTp8UQxL6VaIYxw07jI0cHLW8toI7C28rQp0kkbshMjdHPTskGJAIrH/jKSdrqpuMX7lt0tZi9+Yeuhf8vAr7iXGVWmKMlGZ+t8TuF3dZITkauh6GT24jgS03XroHPD128T0tuRFjvZ2ypPCywMZ7kI+7V5a4AAA=="
  },
  "/images/blog/2026-12-18-seo-audit-planning/01-seo-workflow.webp": {
    "width": 2402,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAABwAwCdASoYAAsAPt1cpkyopSOiMAgBEBuJYwCdACHfBI9R0QAA/u/SFHJwB3+KAr7nLRgRbx3A8kD76w9CW2mwkJlnzQpk6086+AAA"
  },
  "/images/blog/2026-12-18-seo-audit-planning/cover.webp": {
    "width": 1024,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRsAAAABXRUJQVlA4ILQAAAAwBQCdASoYABgAPt1gpk6opaMiKA1REBuJQBUgAqADHFDJgfdnS/EioByBlafvFgBMAAD+6yWw6lOnxRDEvpV1hgIRKZnx2BYIEdkC4N9OjEgZKu6vjgY1bdCyCSVb7VB7a4rAK/OdYqrpEPL0Wn1ix5q7QV23zYFHQfqhEYX/gzym8hhJQGbhj1p2NT+7txPg7fI4NSEtGvQnI0GvaJ6XA57xLMV4ven1kZ9aobpTJAqZAAA="
  },
  "/images/blog/2026-12-18-seo-measurement-planning/01-seo-workflow.webp": {
    "width": 2402,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAACQAwCdASoYAAsAPt1cpkyopSOiMAgBEBuJYwCdACHfBI+ZWiAAAP7v0hRycAd/igK+5y0YEW8dwPJA++sPQkEy9ZMdDp/OjGecW+AA"
  },
  "/images/blog/2026-12-18-seo-measurement-planning/cover.webp": {
    "width": 1024,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRr4AAABXRUJQVlA4ILIAAAAwBQCdASoYABgAPt1ipk6opaMiKA1REBuJQBUgAqADHFDPhA60xa9XTvy5RVYH781MGAD+6yWw6lOnxRDEvpV1hR9qBGz/dOeGfoTG0nS0XYoU6ymYu4SVvVfltIsJ86p+RADj/wem9a1fM5uu+uh7cyeG8U/aEu+fDYopbcA1GxoQ2WHbm7uskJyNXQ9DJ7cRwJabr10Dnh7EREcfJavY4tS8XvT6yM+tUN0pkgVMgAAA"
  },
  "/images/blog/2026-12-18-seo-operations-collaboration-implementation-governance/01-seo-workflow.webp": {
    "width": 2402,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAAAQAwCdASoYAAsAPt1apkyopSOiMAgBEBuJY2llRgAVBAAA/u/Y00pkpzPfZ6a0VguI/dP3h813K22HtmVsWO/MwN5Y3wf/sblrg44vokgAAA=="
  },
  "/images/blog/2026-12-18-seo-operations-collaboration-implementation-governance/cover.webp": {
    "width": 1024,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRr4AAABXRUJQVlA4ILIAAAAwBQCdASoYABgAPt1iqE+opSOiKAqpEBuJQBUgAqADHFD0/7E98aP93E1gSncaRlQS4AD+6yWw6lOnxRDEvpVolF5wb0VLDtX9PCr6mQ2y0I5f3QD5jatuhZBJKt9qg9tcVgFfnOsVVz8lKi7f2ClO2HmHkVbOCExW0orL0Ss1Gr4Q2WHbm7uskJyNXQ9C9RUtp6TGY23VqNkmK98nd7N5qUeThTZ+nQrZdye0j3TlkAAA"
  },
  "/images/blog/2026-12-18-seo-performance-analysis/01-seo-workflow.webp": {
    "width": 2402,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAABQAwCdASoYAAsAPt1apkyopSOiMAgBEBuJYwCdACHfBI+gAAD+79IUcnAHf4oCvuctGBFvHcDyQPvrD0J/rcPdTJuh4cn4wjMJBCFKQAA="
  },
  "/images/blog/2026-12-18-seo-performance-analysis/cover.webp": {
    "width": 1024,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRr4AAABXRUJQVlA4ILIAAAAQBQCdASoYABgAPt1ipk6opaMiKA1REBuJQBUgAqADHFCu0NR/cu4TecgF1USEkslgAP7rJbDqU6fFEMS+lXWFNUP2FZT2gtGg+P6nVfZvgrGwZiIXNtWPfVfltIsJ86p+RADj/wem9a1fM5uu9EEGn9ZrOM7684vS5eBZMrvcA1Gr4RW0XIAKrRZkldYXBP1ICBFFCUn2Nt1WZpCLdLf5+1DuQMNq/yFbLuNKweLWoDAA"
  },
  "/images/blog/2026-12-18-seo-terminology/01-seo-workflow.webp": {
    "width": 2402,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAAAQAwCdASoYAAsAPt1cpkyopSOiMAgBEBuJY2llRgAVBAAA/u/Y00pkpMYwT/q3rBcR+6fvD5ruVtsPbMrYsd+ZgbyOD7G2ORZz6uP1qQAAAA=="
  },
  "/images/blog/2026-12-18-seo-terminology/cover.webp": {
    "width": 1024,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRrwAAABXRUJQVlA4ILAAAABwBACdASoYABgAPt1ipk6opaMiKA1REBuJQBUgAqADHFCu0NWH3fLQ50IXAAD+6yWw6lOnxRDEvpV1hTTsmmhdxlelMq1OmVpIlnMRC5tqy3W7ITI3Rz07JBiQCKx/4ylj9vPM+srt9C/+vyXAKYoPVMA6ppowk0fCP4G3x0M7kUotouQAxXyw1aHMh8HcgnVvH4Sh2vDjtfhjMpuxjsxY72mvTVUvvMZ7kI+7V5a4AA=="
  },
  "/images/blog/2026-12-18-shopify-course-learning-map/01-learning-path.webp": {
    "width": 1406,
    "height": 1054,
    "blurDataURL": "data:image/webp;base64,UklGRpAAAABXRUJQVlA4IIQAAACQBACdASoYABIAPt1cpUyopSOiMAgBEBuJQBmf65A7oNigTf4Xm6Stj6zhOZAA/vAS/ztr8onni1QqjGuK//Kt9O50Tc0eLa59wuexPJM1llNVVutdwERlc/g/NXQLibsG2T858wymnpMLzx3/a5yOGx5D1hZxT8GQlxdeKzScwYMSAAA="
  },
  "/images/blog/2026-12-18-shopify-course-learning-map/02-tool-boundaries.webp": {
    "width": 1362,
    "height": 964,
    "blurDataURL": "data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAADQAwCdASoYABEAPt1mrFEopSQiqAgBEBuJaQDJEBGKUArZcteRTcAA/vAZSuGhd51cMNfc2xrGLCrDUhRFqfuJgmTSiPuROMjGlDGZjVD5/lSlHL95I5IDomO20Vxa1TmWAAAA"
  },
  "/images/blog/2026-12-18-shopify-course-learning-map/03-delivery-gates.webp": {
    "width": 1440,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAABwAwCdASoYABIAPt1mq1EopSOiqAgBEBuJZwAALnWR2bDToIAA/ueemosv6jHeghwGKRihOxaWLsv7J8fSE+2TlKvpt53GusKuu07XntBNOGtoehcwCUgHFTZ3hqRI0DYAAA=="
  },
  "/images/blog/2026-12-18-shopify-course-learning-map/cover.webp": {
    "width": 1254,
    "height": 1254,
    "blurDataURL": "data:image/webp;base64,UklGRuQAAABXRUJQVlA4INgAAACQBQCdASoYABgAPt1kqE+opaOiKAqpEBuJZgCxHzAOAbSUhYBHIMysXeA+igL5+ROURMSoAAD+5xQmsLJwaT66zueAoEmY2VUJnENTTJAf8X7NsridUCZNwAfXM2YP9PG10L7Fyd65cuRR/RDVxRSYTSzXaYOgP4kHESkuPnliX8iTel3itdJR7nIwDIqw9WZrJIsmngu4wEA/09OiiCihBKn22+O10fXoD7zoWs6EpHbbvAwUNx4BCvM753V+R5gTfd9acJpo/+CufxTF7oM8iisqH4nAAAA="
  },
  "/images/blog/2026-12-18-site-architecture/01-seo-workflow.webp": {
    "width": 2402,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAABQAwCdASoYAAsAPt1cpkyopSOiMAgBEBuJYwCdACHfBI+gAAD+79IUcnAHf4oCvuctGBFvHcDyQPvrD0J/rcPdN+pq78YRmEghClIAAAA="
  },
  "/images/blog/2026-12-18-site-architecture/cover.webp": {
    "width": 1024,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRsIAAABXRUJQVlA4ILYAAAAwBQCdASoYABgAPt1iqE+opSOiKAqpEBuJQBUgAqADHFEf4Yk4U8IfV3GQP2MXMowOAAD+6yWw6lOnxRDEvpaURtFa+GunhMawDzwsPQ0GMwU7bU8ALFgPuZRcMdnpOo+Ie7oASwDOlUk5VYV7OUxyF87V/mTw3in7Qlr5K0nbuAJ4bk3yVEhQ1Ch0WEjhf2pZteJzxK0o+4GQ4jIfWHn36lbEsg3vZ52lFVezGfhdddC62AAAAA=="
  },
  "/images/blog/2026-12-18-site-performance/01-seo-workflow.webp": {
    "width": 2402,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAAAQAwCdASoYAAsAPt1cpkyopSOiMAgBEBuJYwCdADBhegAA/u/VyLVf+vkLgNHBr1guJVzVpJ8QHGq+Z2DfHwuSG1Q4ifJZmdCRP11SAAA="
  },
  "/images/blog/2026-12-18-site-performance/cover.webp": {
    "width": 1024,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRsAAAABXRUJQVlA4ILQAAABwBACdASoYABgAPt1ipk6opaMiKA1REBuJQBUgAqADHFCYjbtzduC79Bu2gAD+6yWw6lOnxRDEvpV1hgYyFONM9BGkdmEU2i9kiVReQNgvqzpy3FMWQSSrfaoPbXFYBX5zrFWZvb/p2/brNdN6VX5LgFMUHql6vhiY3kLcA61J8dDO5FKLaLkAFVosySusLgn6kBAiihI1cffOJ57fJHOl7y2DzYLmrGaYjFN0MaeoD5pgAAA="
  },
  "/images/blog/2026-12-18-technical-diagnostics/01-seo-workflow.webp": {
    "width": 2402,
    "height": 1042,
    "blurDataURL": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAABQAwCdASoYAAsAPt1cpkyopSOiMAgBEBuJYwCdACHfBI+gAAD+79IUfWoqrrzPly3W0mnVpYzPSQPvrD0J/rcPdTJuh4cn4wjMJBCFKQAAAA=="
  },
  "/images/blog/2026-12-18-technical-diagnostics/cover.webp": {
    "width": 1024,
    "height": 1024,
    "blurDataURL": "data:image/webp;base64,UklGRrwAAABXRUJQVlA4ILAAAAAwBQCdASoYABgAPt1iqE+opSOiKAqpEBuJQBUgAqADHFDH54HWwfXupedTJKf9o42bAAD+6yWw6lOnxRDEvk+HdLguwzfGqwv0EW6mtKICUpk/PM4QWQSSrfaoPbXFYBX5zrFVc/JSou3+zkn0TxBXXHX9nLq6HDObnT0fAE8Nyb4xsO3N3dZITkYSRO3yODUhIrti1LyXkLDf6K0M2fVv6mydqAJYGM/C666F1sAAAA=="
  },
  "/images/blog/2026-12-19-ai-foreign-trade-guide/01-course-map.webp": {
    "width": 1462,
    "height": 862,
    "blurDataURL": "data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAADQAwCdASoYAA8APt1apkyopSOiMAgBEBuJZwC7ACHw1ginc9F+g4AA/urg8UJMTuyxGqpMYvIbETyYXY3PtDnfL/GABy31PLUMlfzXEXalOoJGDHyWekFMVFJULJSQsaooAAAA"
  },
  "/images/blog/2026-12-19-ai-foreign-trade-guide/02-inquiry-review.webp": {
    "width": 1462,
    "height": 1034,
    "blurDataURL": "data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAACwAwCdASoYABEAPt1kqE+opSOiKAqpEBuJZwC9WBEOL+2pW5WDAAD+6yz7as5D6u2f7VyCTATrCjOH2Cxlayg077HvAx2m9eLV5v0Mf4zgnyyMFRDVwwR5sDiNzBJ4WwlIAA=="
  },
  "/images/blog/2026-12-19-ai-foreign-trade-guide/cover.webp": {
    "width": 1254,
    "height": 1254,
    "blurDataURL": "data:image/webp;base64,UklGRuoAAABXRUJQVlA4IN4AAABQBQCdASoYABgAPt1orFCopaQiqAgBEBuJYgCdMoAlrwvUNd4nI1TzyvqFPg8DOiUpcOAA/up8eItvhoc0DdzTLLJHN6zfgazSf8gPULVtwHNbbTu+U/7xlWNUGK8iYRtQQvC8DNQojz6r8QhFfGchu3HVSgUl+z4rlGP6CxUb34i6z3leZXux+VVqSf1/fH2TKYr7z8wrt5bRbGsKCYCVmWlyVeKGkUX7MpyuJ93351uDMyz+/k/oZwWb+XMyulPgTXxX5AQBgy270CH6emXR65wY33oKU6adgyRXwAA="
  },
  "/images/blog/2026-12-19-alibaba-com-seo-geo-roadmap/01-alibaba-seo-geo-map.webp": {
    "width": 1922,
    "height": 1082,
    "blurDataURL": "data:image/webp;base64,UklGRn4AAABXRUJQVlA4IHIAAACQBACdASoYAA4APt1apkyopSOiMAgBEBuJYgC0/Qg5/8B3m+Q1xf/aCErMl4AA/tW+V/0UQyfMEn6ZvPSECX+q2DqaeI9v++1nuYawHcyGkT1/aPLm3vdClRkzVIOy0yjFrqy+pxhnKja8CP5AjtkVAAA="
  },
  "/images/blog/2026-12-19-alibaba-com-seo-geo-roadmap/02-growth-loop.webp": {
    "width": 1922,
    "height": 1082,
    "blurDataURL": "data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAACwAwCdASoYAA4APt1apkyopSOiMAgBEBuJaACw7CK5+TVNcPE1oAD+1b5KciuJ6RPvQ+EEdLL5LyvCVIKKkv3luzoA46LwFtobCC+gJmczAJZbtsBeCfvEPYK8m0KGweQAv8AA"
  },
  "/images/blog/2026-12-19-alibaba-com-seo-geo-roadmap/03-90-day-roadmap.webp": {
    "width": 1922,
    "height": 1082,
    "blurDataURL": "data:image/webp;base64,UklGRngAAABXRUJQVlA4IGwAAABQBACdASoYAA4APt1cpkyopSOiMAgBEBuJagCdEf/gQH/a/JeVx+VBOiwAAP7VxbE8GsINf+HjP5pGtoImITVsYMH3W2xjWhNEqN9fsjaGq/5h3quK5XDyGCYNYG8+r+Q0jKJDHNVIgn4FEAA="
  },
  "/images/blog/2026-12-19-alibaba-com-seo-geo-roadmap/cover.webp": {
    "width": 1254,
    "height": 1254,
    "blurDataURL": "data:image/webp;base64,UklGRv4AAABXRUJQVlA4IPIAAADQBQCdASoYABgAPt1mq1EopSOiqAgBEBuJYgCsEf/ngBi6Rwsa8z6yQTW3gcP5uiWN7Cg71+AAAP7fG4mjxvjaChwCXJaxuv5uTT3pfdO1baYUnPy06Vh6TXgUgnfy51xONtAGIPqfub4nVH8YwjdVU9hdV1aTSqv9bVbIWbwtxK4sF8uxnVcd2g9dODcSkhNF1y9zD9LXGwc3U/cDJWwom9TMgoI2PSejQgbGMdHupEJT/r5zhs9Da9rdPSTGmxI24QLGJ5Mihqc4zCFQQcOUFH5SUgCnAikSrCswHaZpngnMFnZkaKzpKEQgBXwGnBoAAA=="
  },
  "/images/blog/2026-12-21-ai-fluency-4d-framework-notes/ai-4d-decision-loop.png": {
    "width": 684,
    "height": 153,
    "blurDataURL": "data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAACQAwCdASoYAAYAPt1apkyopSOiMAgBEBuJZwDA3B5frcbPVHYAAP7zmsmV24FMhOSjjEDRapqz1WlwpVwwpFrSXapGUYGFQ5OZ7OoMQOU6CD//JbIAAA=="
  },
  "/images/blog/2026-12-21-ai-fluency-4d-framework-notes/ai-capability-boundaries.png": {
    "width": 684,
    "height": 153,
    "blurDataURL": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAABwAwCdASoYAAYAPt1cpkyopSOiMAgBEBuJQBOgBDjt4sP+csgA/vTccrAoeAIaaOgQL/9+RUu4q4jG/V9bV33XxJ+ZwtocslhyrgVoUYR7GAAA"
  },
  "/images/blog/2026-12-21-ai-fluency-4d-framework-notes/ai-colleague-capability-map.png": {
    "width": 684,
    "height": 153,
    "blurDataURL": "data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAACwAwCdASoYAAYAPt1cpkyopSOiMAgBEBuJZwDA3B9EIEfdGmpsEAD+85rJleszIZIoYb9jn40s4fF30WsV3w9d78C3pLrSityxhYI6iU6MIHHZ43pQAA=="
  },
  "/images/blog/2026-12-21-ai-fluency-4d-framework-notes/ai-context-window-workbench.png": {
    "width": 684,
    "height": 153,
    "blurDataURL": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAADQAwCdASoYAAYAPt1apkyopSOiMAgBEBuJZwDA3B6W/Zc3poPcTEAA/vOayZXbgR5o0oN0+RFofmsMAgB+POebHkjPiz7x0Wem1mw/7PG9KAAA"
  },
  "/images/blog/2026-12-21-ai-fluency-4d-framework-notes/ai-diagnosis-two-properties.png": {
    "width": 684,
    "height": 153,
    "blurDataURL": "data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAACwAwCdASoYAAYAPt1cp0yopSOiMAgBEBuJZwDA3B9RkJCkwcllAAD+85rJleszIZk+V/5FCNK3gC4csqkp/4d2hVFO+d1LKxxV6XbMBX1YG6ogQQlP/yWyAAA="
  },
  "/images/blog/2026-12-21-ai-fluency-4d-framework-notes/ai-failure-diagnosis.png": {
    "width": 684,
    "height": 153,
    "blurDataURL": "data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAACwAwCdASoYAAYAPt1apkyopSOiMAgBEBuJQBOgBECBlT1rpYgGwAD+9NOo10tvRMAi+se+ok93AvmN6zUmfsSB+EiYMMZHX/Vpa9Hdrz5ROophHsYAAA=="
  },
  "/images/blog/2026-12-21-ai-fluency-4d-framework-notes/ai-fluency-4d-framework.png": {
    "width": 684,
    "height": 153,
    "blurDataURL": "data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAADQAwCdASoYAAYAPt1apkyopSOiMAgBEBuJQBOgBEQf8MeKApo4jIAA/vTcdn0qNd5vIF0eo0CvTM4YxKdVF4xoe19NOXU5/6odRJ+CkQNX72ngbhs9KIfAAAA="
  },
  "/images/blog/2026-12-21-ai-fluency-4d-framework-notes/ai-fluency-responsibility-chain.png": {
    "width": 684,
    "height": 153,
    "blurDataURL": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAADQAwCdASoYAAYAPt1apkyopSOiMAgBEBuJZwDA3B7HX3//cGT0vAAA/vOayZXrLHZx/UrPOupXm4kZ5SdEAxBDn/nCJw3SH4+1o/w6bPG9KAAA"
  },
  "/images/blog/2026-12-21-ai-fluency-4d-framework-notes/ai-hallucination-citation.png": {
    "width": 684,
    "height": 153,
    "blurDataURL": "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAACwAwCdASoYAAYAPt1apkyopSOiMAgBEBuJZwDA3B6utF6R4b9DAAD+85rJlhn6oD59Y6MdRYDZbkoKWsPGVnhMSAdO0DV/K/0Sc61tML9wqamAAAA="
  },
  "/images/blog/2026-12-21-ai-fluency-4d-framework-notes/ai-next-token-context.png": {
    "width": 684,
    "height": 153,
    "blurDataURL": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAACwAwCdASoYAAYAPt1cpkyopSOiMAgBEBuJZwDA3B9FRLI7xrpeAAD+85rJlSSqogGoBeHg8i7IRXIspXt6uxEFDis+LJ/l6Z2hkUKMmj0KAAAA"
  },
  "/images/blog/2026-12-21-ai-fluency-4d-framework-notes/ai-prompt-iteration-loop.png": {
    "width": 684,
    "height": 153,
    "blurDataURL": "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAACwAwCdASoYAAYAPt1apkyopSOiMAgBEBuJZwDA3B9Bt5zqcyIYAAD+85rJlTdjHgctEpl3BY9K4ztqvVFhMQD2st+v90Rn4yuWf5bcabhU1MAA"
  },
  "/images/blog/2026-12-21-ai-fluency-4d-framework-notes/ai-risk-and-trust.png": {
    "width": 684,
    "height": 153,
    "blurDataURL": "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAACwAwCdASoYAAYAPt1cpkyopSOiMAgBEBuJQBOgBEE1WO8aUKkG6AD+9NOpAqXmiz1+OA4Eaxx4k6qLxjDJe3NIArYytwhl8UNHgwNgEbIRs/QAAAA="
  },
  "/images/blog/2026-12-21-ai-fluency-4d-framework-notes/generative-ai-pipeline.png": {
    "width": 684,
    "height": 153,
    "blurDataURL": "data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAACQAwCdASoYAAYAPt1apkyopSOiMAgBEBuJQBOgBEPnO2RyVnDIAP703G0DSwK70csAZgOkiXGBsZCb0x+bcsZyoxi6rt3A3eBZsyVk87oE6imEexgAAA=="
  },
  "/images/blog/2026-12-23-backlink-building-value-exchange/01-three-link-paths.webp": {
    "width": 1856,
    "height": 1046,
    "blurDataURL": "data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAACwAwCdASoYAA4APt1cpkyopSOiMAgBEBuJZAC06CHEeiEF54d+6AD+6t4jw5GyuCru+OEkQhJd7fQr+zutMGh5etah/b2kbbNj+wttMdcJCVsDUhsKkLXmtH75U6AA"
  },
  "/images/blog/2026-12-23-backlink-building-value-exchange/02-five-link-quality-dimensions.webp": {
    "width": 1856,
    "height": 1046,
    "blurDataURL": "data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAADwAwCdASoYAA4APt1cp0yopSOiMAgBEBuJZAC7ACFsm4X2imoDYPfQAP7q3GNE4OEoD08ug31kKksCJqeWizzuGgpJ4KPHC7nvgLNK2mq4Z2AbtJ0wmGd7BNY9Ztm4DEVAAA=="
  },
  "/images/blog/2026-12-23-backlink-building-value-exchange/03-link-magnet-and-outreach.webp": {
    "width": 1856,
    "height": 1046,
    "blurDataURL": "data:image/webp;base64,UklGRn4AAABXRUJQVlA4IHIAAAAQBACdASoYAA4APt1cpkyopSOiMAgBEBuJQBOiP/wHYOCImGXZUHQ3AAD+6qlrmvlwD6QhruvipEyMfh7Qo261fPk9lsrfj2TqggbsfwRy+hD3AmOJOHsPLUZFBOQuzo5ktVuGR32Ei1AhyaeDi+T8AAA="
  },
  "/images/blog/2026-12-23-backlink-building-value-exchange/cover.webp": {
    "width": 1984,
    "height": 1982,
    "blurDataURL": "data:image/webp;base64,UklGRrgAAABXRUJQVlA4IKwAAAAQBQCdASoYABgAPt1iqU+opSOiKAqpEBuJbACdMoHgaIz9E+Za6+YUjVUGALJ9Eu8AAP7rFPGw+svXIlEvF13N/h5h/QL3mWexw4GT/c1Lhbt5FcFbakO37usOCx1PYCta/2ZW2WDM7F7F+VMephzILWqH3+kS/6rp7T3iv1bi/qBZ7niPwGlUkie9rAgdK8tDZZMLvPsY92Q+e/g0qRCMNulRQuBS3O1S8AAA"
  },
  "/images/blog/2026-12-23-google-search-and-keyword-research/01-google-two-mechanisms.webp": {
    "width": 1856,
    "height": 1046,
    "blurDataURL": "data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAAAwBACdASoYAA4APt1cpkyopSOiMAgBEBuJaACdMoH0AANoK38zPcifZ4AA/ufz+poKKRjb+a2NzYS3P90FSZ7PrNSWDyxWgiyz/tjh8r8qJksHJxLySBFofjbZZgVIFJ/ZTVVJWkRhbeFzQ6+/BatONRhdMgwA"
  },
  "/images/blog/2026-12-23-google-search-and-keyword-research/02-five-step-keyword-checklist.webp": {
    "width": 1856,
    "height": 1046,
    "blurDataURL": "data:image/webp;base64,UklGRngAAABXRUJQVlA4IGwAAAAQBACdASoYAA4APt1apkyopSOiMAgBEBuJZAC7Ef/gPibWn/m4WfR/UAD+6t4TpbxKgt4uPeG4gwKx/MQPr+LVJSKZKiJHjhZR4rYtZOMWoxIsclTFA0CHA8s/TcKeDiR3OlT1RRZk4QP0EAA="
  },
  "/images/blog/2026-12-23-google-search-and-keyword-research/03-keyword-mining-funnel.webp": {
    "width": 1856,
    "height": 1046,
    "blurDataURL": "data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAAAwBACdASoYAA4APt1cpkyopSOiMAgBEBuJZAC7EfqgPJPBBxzE1G9mTgAA/ureF7Kq0MKOp+MBQuenakF+egDMu22ehGr3zdE04+CcKAERIUJK/6ZkSsMHy+eTw4cbxuSJ/5xGYBb1RmgA"
  },
  "/images/blog/2026-12-23-google-search-and-keyword-research/cover.webp": {
    "width": 1984,
    "height": 1982,
    "blurDataURL": "data:image/webp;base64,UklGRtIAAABXRUJQVlA4IMYAAAAQBQCdASoYABgAPt1mrFEopSQiqAgBEBuJQBOiZAADs0Yt6npnGhYaxqNiu4gbPdgAAP7tp1HLahRtLqKj805rtx/DwC1UT/Pvk67gzgFxjpo6QL5LRTC7Tg0JXlCIVWTEq+98mkLwrRL+e2M0os8fHosmNEMJHxbIYBrUO0hVTa96PkIUpJB/MJaXBaEmcIqwpKFN8C3cOs/Wn0sFtR2QtXWarv41FSqblvtGRVcU/nwJRQnwzhH2m8MBPKsukytA8xawAAA="
  },
  "/images/blog/2026-12-23-page-seo-promise-and-delivery/01-promise-vs-delivery.webp": {
    "width": 1856,
    "height": 1046,
    "blurDataURL": "data:image/webp;base64,UklGRngAAABXRUJQVlA4IGwAAADQAwCdASoYAA4APt1cpkyopSOiMAgBEBuJYkwAU0d+qBQi39CsdAAA/u8bvcf/KZ5fe5mDN7+lT1SKBTEnzjMGQGrwpdts9CNXvkcPXBsD1VZBp10iApcVv5DPusYtt6778u66HWcwRdI2gAA="
  },
  "/images/blog/2026-12-23-page-seo-promise-and-delivery/02-seven-step-tool-page.webp": {
    "width": 1856,
    "height": 1046,
    "blurDataURL": "data:image/webp;base64,UklGRnwAAABXRUJQVlA4IHAAAAAQBACdASoYAA4APt1apkyopSOiMAgBEBuJZAC7Ef/gPQ+/WLOihnzC7AD+6sz4KWca0iIdrpbew5gc6OiHgegcWqSkD/D1V8jeb9o691XwwvQAKfUz3OU6h9je33LD1sXFlGbt8EoqGVi8M9gXgAAA"
  },
  "/images/blog/2026-12-23-page-seo-promise-and-delivery/03-tool-page-skeleton.webp": {
    "width": 1856,
    "height": 1046,
    "blurDataURL": "data:image/webp;base64,UklGRnIAAABXRUJQVlA4IGYAAAAQBACdASoYAA4APt1cpkyopSOiMAgBEBuJZACw/f/gPHLEfRroLpi+AAD+6tz2MQd6mYIaoB0qil9WQ0461Wu75vyaCT30P2EinO7wEGN6DVSHQk2Uhef6MRIP3PgmJFqdi8BBgAA="
  },
  "/images/blog/2026-12-23-page-seo-promise-and-delivery/cover.webp": {
    "width": 1984,
    "height": 1982,
    "blurDataURL": "data:image/webp;base64,UklGRrIAAABXRUJQVlA4IKYAAADQBACdASoYABgAPtlWpUyoJKOiN/VYAQAbCWQAnTMvwaFUSyG7qpMu2+2qGB2lAAD+64VyBYk4ZQ8qewS+Rb6IP8EQYigUGxmJsQBQSXQZDKR3xs80gyfCq/5uRQzfBryx7pEzuZ/QfwiFTj3fBfGx9wkOVf+zy7xWLBs/Ax2PcfuC96bTs0FLRGaNO6fS2t6ATKLonwv0gSz0j9XIYJ9BQny1eSQA"
  },
  "/images/blog/2026-12-23-technical-seo-get-discovered/01-six-technical-tools.webp": {
    "width": 1856,
    "height": 1046,
    "blurDataURL": "data:image/webp;base64,UklGRowAAABXRUJQVlA4IIAAAABwBACdASoYAA4APt1cpkyopSOiMAgBEBuJZgCdMoGvjgPFyEl+iNJ2se5EOAD+6y0Z1LYKaXESqHvAu+NiNfh5tw21oR/IhZ0IQ7npmVa+o6ct+k+Ad+1GmUGEjq9NnjADjppnCcKN+U51Bu6mm233GT6VEqt3sWnyBBLGB1AAAA=="
  },
  "/images/blog/2026-12-23-technical-seo-get-discovered/02-rendering-ssr-ssg-csr.webp": {
    "width": 1856,
    "height": 1046,
    "blurDataURL": "data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAABwBACdASoYAA4APt1cp00opSOiMAgBEBuJZACdEf/gPK/5nHsgbpWEKsP14AD+6tODuN/Oo0vTPY342yGT5Mi7c1bCYXa7fQ7vhoLGHUpTFW5zq/zir7/qgcxpuTBmRA+8KOAA"
  },
  "/images/blog/2026-12-23-technical-seo-get-discovered/03-cwv-and-daily-checks.webp": {
    "width": 1856,
    "height": 1046,
    "blurDataURL": "data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAACwAwCdASoYAA4APt1apkyopSOiMAgBEBuJZD0nG9UD/ArSeysp2AD+7xu/OXkAZm3MnCEY1O7Zqwv/BijqMUoHxolR1ZfnkMXsT1PjTpHiWIdSqNn8koSsUrpFdI+MbulniegqlgsAAA=="
  },
  "/images/blog/2026-12-23-technical-seo-get-discovered/cover.webp": {
    "width": 1984,
    "height": 1982,
    "blurDataURL": "data:image/webp;base64,UklGRrwAAABXRUJQVlA4ILAAAADwBACdASoYABgAPt1eqE2opSOiKA1REBuJagCdMoHgzAOKwDB74t130cuU9BMn6AAA/usUpMvomfmJH4kRfE9Y/ttQZizdZfAysi5jlOszKz86H2zf5t0oaECY6bA58201Dfl9tVtwIoeX5sIcsr4syvoZFalv+fe973MIz/jhll6aiL0JHvglKtJGVZvKFhjiMSvS09gAT/yYVF1LEUW0GVK8dG0SpU2Zv4z9ke1QAA=="
  },
  "/images/blog/2026-12-23-why-seo-still-matters-2027/01-ai-search-and-seo.webp": {
    "width": 1856,
    "height": 1046,
    "blurDataURL": "data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAABwBACdASoYAA4APt1apkyopSOiMAgBEBuJYgCdMoGvwAPJB6KYYoeAq+qWwAD+6tFldXFQoq7KAps+mSuaFAWs9NPGHy/CiWLTaRgwwRf0SXaly/n2RfhcP02i9Y512SiS/fvdXVR38lDHR4TDev58dUWZD32KP6MQ94P8AAA="
  },
  "/images/blog/2026-12-23-why-seo-still-matters-2027/02-four-modules-pipeline.webp": {
    "width": 1856,
    "height": 1046,
    "blurDataURL": "data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAAAQBACdASoYAA4APt1cpkyopSOiMAgBEBuJZAC7Ef/gPiKVgK3kaJJM0AD+6t4XuCi52up2eDB2JgVnaBWubI6fnduZy66/4cavTU9xtqnLjFWfioSBnM2CkHFA0xSMjJ2H4HEANYAAAA=="
  },
  "/images/blog/2026-12-23-why-seo-still-matters-2027/cover.webp": {
    "width": 1984,
    "height": 1982,
    "blurDataURL": "data:image/webp;base64,UklGRsYAAABXRUJQVlA4ILoAAACwBQCdASoYABgAPt1iq08opSQiKAqpEBuJZACdMuCYA//98ygMW1gK8Xc+xuPMR8PiLGUfgAAA/u2nUcsQi7GMXXoB/3/keyisO38TbdymRCPpFxhL6BxNGGSyxKeuPJ/prmy/3cVc6xbqFdZQj/zzN8e9BaGZ3udqcS3aRICRo8IsbRBNkoWwstOxZJQnkLcHilz2TB/k5A2t+iitr1Rwl9pLNGxElVeKMosrS5+tdH6Om+bB36EuzAA="
  },
  "/images/blog/图片提示词/01-比例.png": {
    "width": 1448,
    "height": 1086,
    "blurDataURL": "data:image/webp;base64,UklGRrgAAABXRUJQVlA4IKwAAAAQBQCdASoYABIAPt1kq08opaOiKAqpEBuJZwDGQdbPZhjwsf1hwFG3Z68rB/BL1SXAAP7zgf/feSaQGE8MSEOrKeqELycnX3oJRKh2igiegV07plswgqMDaFxmkaWTdp3J4M+Sr5zA+QKF+xOAxarjPix0WEZbBaknqnziwr7wg90edLDuoS8xqQAtLOPHA/BIg4HmYr+mReeNh+LdZgOY+gTtutGQ+kdjZYoA"
  },
  "/images/blog/图片提示词/02-构图方式.png": {
    "width": 1448,
    "height": 1086,
    "blurDataURL": "data:image/webp;base64,UklGRvwAAABXRUJQVlA4IPAAAAAwBgCdASoYABIAPt1mq1EopSOiqAgBEBuJYwC1G2dB/TASoHvAGGYjU0Cp8j/9GgZ7b2AX5AsEuNogAP7wFucVvY/VWyTw1Fr8Cu9Arm9Az0dUtlBvC0QxP6envNr5uWRZZfrM8o9NfSWmt0IYt1wh8tjbaw7HdNvLW8T7jVyeY8QdGaAF/Fecalb6mBBQ2UryvI329z+uePwSAcWGOLdQ09NJfR1eSo8jgEtoOIO7CAPHihFyehf+/WigxAaWTyFilgtkaPwAF6emTUVxVitzeMIu9wL0e6ekXRTRBp1z68iWb6CQm9rdJkM0ddqgwAA="
  },
  "/images/blog/图片提示词/03-风格对比.png": {
    "width": 1448,
    "height": 1086,
    "blurDataURL": "data:image/webp;base64,UklGRgIBAABXRUJQVlA4IPYAAADwBQCdASoYABIAPt1mqlEopSOiqAgBEBuJZgC7Ef/jekcAhuSsz5Sb/pedESNPJKQTNGFlNk0NgAD+8fzl0KT8f4DB7NIvMw1JUZWDdLa1zSvOKhFQG4Ir+eHnjmD5vjQ+3YVXj+3jlQH5fg4FQ8FTZcVbiuaIxUiK0m6QOOUKabSTVBSM1TEo1SUMTofW+rHoo9X0Mi2F51zBzRJY4FAQGJmpegO/RUb2W/+ygdfaF2CMiIa0JfRQqUE1YJiXh8ap5ifxifljT6nS2JX0lhJWmJI3+0zfOAqyzLLfJkIGuUMUNiOKrZ+XcIhA/S2H8kZWHMqgAAA="
  },
  "/images/blog/图片提示词/04-镜头视角对比.png": {
    "width": 1448,
    "height": 1086,
    "blurDataURL": "data:image/webp;base64,UklGRgABAABXRUJQVlA4IPQAAACwBQCdASoYABIAPt1mrFEopSQiqAgBEBuJQBA8TsCPoCtHDpPrargroEujVifh1lMSc2ZksvQA/vOCuod5jPCA0fuZ4ILP/CeClZ8KNRzZn9bq8lqbNITTbHDHL7EZqbpbfyF2TRUMh++0Tq3RZKbBFInBK9skcsjQCl6OxDyGT2+9/p03uL0JNXiMUy6WDIyRO95r/tLi79NNf/C60/VdE4l+WEMezSrynr3aBAFgP9amB5fsRM1NnxBIjbWKT/7oP2UKFGo/2EJ0RpTPeSEyIDLiHuGlNzoD/hOtP+hld+nYIRPIOJmhFuxuN6Cn7r0AAAAA"
  },
  "/images/blog/图片提示词/05-光影对比图.png": {
    "width": 1448,
    "height": 1086,
    "blurDataURL": "data:image/webp;base64,UklGRrwAAABXRUJQVlA4ILAAAABwBACdASoYABIAPt1ipU6opaMiKA1REBuJZQAFEAFxiP2pJrzISDDLBJcmAAD+8fF/s4DnRVlOsZpvV+I7+2nHJ3cL/pQyFy059KgC4HJzXr1Tg8FvkReADqLMeX+navlc3o2XWlDOG3URHPDgXeftZPlr6AKOLmKJe8WDdmbPTQRcEAttvkrnNjmthyHZKfXr/zYHAuO0bfkCpuL9Y+sXuWaorkehPkZKuzqow60AAA=="
  },
  "/images/blog/图片提示词/06简单提示词vs完整的提示词.png": {
    "width": 1448,
    "height": 1086,
    "blurDataURL": "data:image/webp;base64,UklGRpwAAABXRUJQVlA4IJAAAACwBACdASoYABIAPt1mqE+opaOiKAqpEBuJaQDLaBBVJegW6dGHEd7r/1deO08oAP7wTGFKdTO/1z3zL7RdHdMrKbO82K3m/G/p1Rk3Fd+jDeZT+62qEdyQscGxRlKTRwLbtNHaHEeiozhImGt8VzLzOQJWvgwGumGmNQ7RgpaGEdDQKB/AvoOwGC7S7RQAAAA="
  },
  "/images/blog/图片提示词/07无约束和强约束.png": {
    "width": 1448,
    "height": 1086,
    "blurDataURL": "data:image/webp;base64,UklGRrAAAABXRUJQVlA4IKQAAAAQBACdASoYABIAPt1mq1CopSOiqAgBEBuJYwCzgA9+7DvunrhqOrHAAAD+8ExvOtVjvqwW7Z1Xew287w0TrNt+VNlBQB5A9rrx2Mo2onsPwPpBrcpMe8gEQKiGDtkM43132sST3jyAhHNrgv65QAzMBuLb1XC4ioIxIqquEL7ZUN1TBydkPfDa6+pM3rCasDr2BsvUu7iBHXEfXYYk/IQEhRMoAA=="
  },
  "/images/course/gpt-image-2/lesson12/01.png": {
    "width": 1122,
    "height": 1402,
    "blurDataURL": "data:image/webp;base64,UklGRkwBAABXRUJQVlA4IEABAADwBgCdASoYAB4APt1iqk+opSOiKAqpEBuJYwC/Sf/2P+WKyZ348XugcM/DYzhxIewuETaJBW3SH25YBFay+5kAAP7rsQWSeWaLHRpaIaRt0FBLHg6AzZR3i3p2c0lVThCpeFKBhQKvdi/4UWmlPowAZ8K7JpQlY2WO3wALpRpsEr7FPO4WO1iaEWw9atgKwN/35Wg5aagfw9SU5z/5TLA105DINV3O6+PjXaT6R257Tm9r06dxbvIx/yO3QbdV+yl8jk4sy7cLh1ccZQyX2Ur2a0WxVX4fu1+LY1nDcf8BNA1ZXteGm/mhgC/SCdZLj8d0GLL/RPqDCjcQgNtEjWdGtGq0dOgCrolBqn/ZQWaBDzdTcgP/WA5/5rYB3nYjl26HEEY1AmSVD49iigGnhS6xJeY6njyVQmg/Lsgv0gAAAA=="
  },
  "/images/course/gpt-image-2/lesson12/02.png": {
    "width": 1122,
    "height": 1402,
    "blurDataURL": "data:image/webp;base64,UklGRnQBAABXRUJQVlA4IGgBAAAwBwCdASoYAB4APt1apUyopSOiMAgBEBuJYgCsBAgdgQYErDGc+QE+6bFSp8Nw3l3IHmF9Izx7Eg7V9zL1nGUQAQAA/vBu64U43RvpDazNafhAuFvk8ispL6lqCqjLbGCXLSJrkNcD7BtRZ8X0GRWQcCkaihOkaoI95C+8HmOx6Skx/HNXvJeJweNB/SBAat/LN6q0sY6kop7QXHV+RlnqNz9GAcbUoq4cE7Z/5Jukso/bzsjux/aYSwmP4gx5KlVd9zTTKWbOHy7SK8YVOfOTIRmmznh9FPlYD14HpaUP39MU9HFU+YNr9phCNT5EDZrKFVgpzu8pXIK59MP2z5PXMWEblYLbFEhio+N52+OPgnAKCbCa4Ou4BhOXhQPe/lL3viTe5lTFr3LeN9GX1PjRHJjKqyZciIz02b/sSVNO0682B499snGQBwRNXq2dKpB1/qx8v9vSpEAt/G2bG0CJSmBPSdAgAAA="
  },
  "/images/course/gpt-image-2/lesson12/03.png": {
    "width": 1448,
    "height": 1086,
    "blurDataURL": "data:image/webp;base64,UklGRtQAAABXRUJQVlA4IMgAAAAQBQCdASoYABIAPt1kqU+opaOiKAqpEBuJZQCw7YuQZaHTMKms6ZQOy/uP31ZDh/AAAP7nrf+wLLu88bq7wJL/XH1R1VmyaP71Gm78mkOf5251a8rWZzfJKO15x5p3ZmD/9hLJqffBRhBwC5v1ZFdoq0xZEC47wnHDagVArXgETNSCFgO3F/bh7BNfjJ2GvkwD+NbWsZQ4ntFEFtGjM5pHqUAeIAFDZxEAoH8etea94k+niUodcnD94KuqHIAFd3FvqWKlqgAAAA=="
  },
  "/images/course/gpt-image-2/lesson12/04.png": {
    "width": 1122,
    "height": 1402,
    "blurDataURL": "data:image/webp;base64,UklGRoQBAABXRUJQVlA4IHgBAAAwBwCdASoYAB4APt1cpkyopSOiMAgBEBuJQBafP4EjL7w6wLflqAdJ4Td+Lb2R1ct39kh26r61K0RdSAg5A89e4AAA/uq1pvjwlXvJy8N2P3dgasBx6Ka/FRxAi16he0FOIhVS3qx2nnhYJAbtIFaTTy/su0U+WlXUz3XAp8kbGFgYln2oXV+7gsbTeyWhhGqso59A4T5n1AmKPGDgzJeTpF0ZKwx+DmUTqYYYyhohNEVz+3n9vGASDH6JvbDsZ/lOvUIbhuVA8ktDxFoRmCNTVOl6k2XhuEgDvboev2WFLGY6qABFs2+jju5klUBOwZnCMNnyvLN6g5dOQCeSPD2Gf6dfydONsz5ZalgdKfH/9OVHywz19ly0i7NHZtPGqF7t6emHY05YhGh/+Z/C2m4zLVkBcuIGrpgzxp/Id9CnRzVeC9cFDQlJ+wzojP17XNXFhavoW93wf7qzW78Vcc7Q/ZykY4Gh7EZenPxsmUBv3xsGgLUfAAAA"
  },
  "/images/course/gpt-image-2/lesson12/05.png": {
    "width": 1122,
    "height": 1402,
    "blurDataURL": "data:image/webp;base64,UklGRjgBAABXRUJQVlA4ICwBAADQBgCdASoYAB4APt1grE8opSSiKAqpEBuJQBajbOdFkAKqL3QvYA4W9QYmp8vdyao3iz3WG1H4+zXYwR0QyAAA/u3sdBM4LeRr8NqI2rt0l3blgDhKB7tpcUSxWxedNEB5JEp2jobTptDO6kF2k07xxrUHwZbmXWoZZJ2seiP9/Aqo/j6VFBCZhji8KK1QlsWFXUjpjF5xqTcXcwxCury0bAw/lifyoTwn/1/y3BVUdLQiK/dseBGQS63LbRb/eeJrAf9wlSlKF/fiOPsJBJgyRMvQDC76jX0OECN786Douk3ao4JTcGUCymrLcENfP8Pwy9+3Mw/1yMr6s9XoFu8pBXaRhYY/zKqI6NnK4v8smqyL2CayLr2lQHlTkA3sfQn7XAhoZkYkTJ6oAAA="
  },
  "/images/course/gpt-image-2/lesson12/06.png": {
    "width": 1122,
    "height": 1402,
    "blurDataURL": "data:image/webp;base64,UklGRlQBAABXRUJQVlA4IEgBAADQBgCdASoYAB4APt1eqE4opSOiMBgIARAbiWUAxwX/7bjN0GG1ZeB+eub4hnJ+cjc+fbjUQU20MzCFkKy/gUAA/u/1TZo1K4Vd7ANedOTRhxC4dJy4Akos2Ejn5hUGthtl8qOhLbL2HpeaTtlLDpiszcErrzkyhu7emDwqeCM/lq+1JBhyxzf3tAE4jCD2sfneito3BFA0fbTkuE7PZHhL+LBmFNPQoiz94Njg/4+4dMEYry4S9SowTxPa9cwzq8ACIYVXhRY8Hu3u2aTQh1T1BrN7SfTp7OBxY9SPx8jcB2m8r8Vw1p16DKugHU0oExItCT5jNzETFSqGhRlfeAcMHGZw+5NlH81oXX2wm4qdc4LUK8RLfGWelopDCo2U3TVUPNeL2kTQ6bluQOYVsDhRM8PTqzF1gVZy3wPk6m9epBZ9DTsKgAAA"
  },
  "/images/course/gpt-image-2/lesson12/07.png": {
    "width": 1122,
    "height": 1402,
    "blurDataURL": "data:image/webp;base64,UklGRloBAABXRUJQVlA4IE4BAACwBgCdASoYAB4APt1apkyopSOiMAgBEBuJYgCdMuu74TASrFuNQaCTnl5focctrQpo7u3eerHafIwlSIFDAAD+5/kyJvOexQWINyE9HC7En9PgRXMsuUxqJgThIMYnUEcxM9xxeOrFE4dLuETu5hBSW7vm8MGgT/ECPU2HnHxtmfks68ch6ezFrv4M8R7/3bPF236BJphHDHVSTWj7HNeAqfa2T+Bjv7g7DrGhRAwMewELB/6NpV/3O30Cwkl4FaOu7qKYo+Uh5eDVpg2lMWUnsdN2pfTdYkXrnkT5hlQZZ1DQTlz3O7WJ2h8iao9/MIup2qk7JE/7ISX7br1AnR2z4O/bo7wPda4kMBtr+3aHxEdh3v1Z3tfN+NwfzIeJSLspWmqSfjA9Cqx3uskRfKyA6qBWlEOz7vbESzL7e81N/vnNKT4ltSorur9ABAAA"
  },
  "/images/course/gpt-image-2/lesson12/08.png": {
    "width": 1122,
    "height": 1402,
    "blurDataURL": "data:image/webp;base64,UklGRkgBAABXRUJQVlA4IDwBAACQBgCdASoYAB4APt1kp02opiOiMBgIARAbiUAVgIEDsBrAt7QyL7/bKvdInEF/CRKuX6IIkHyHSRJE6EIAAP7zgmmtFoUw7IvC+eXUjygBjAc4tGIw9DrXvm9rwD56MVpAvXeY6Ixf1Oo3SCLjiPwDVZjURcvNcFfklblWGXce2TKPBsK5x1j3Pn+9Y6/DX2bl//2EZsSgv4mrYtCTXiJ7+BhzOtFqtk2YONvWov8TSvql92BzAPOd5To1+YhzSANWSgAtbLL2NnuQ/DzK5aUorJaXy3kk1fO5wn6NV/76FW7LigEIM1kR119NORveo3U4mCNXZpb7XDlsro1UL3ZNWpB5FTIl9yU1ht/rPxfV/7lUQtOPPN17IV7t/X3z9uZpQM2WqaIpZdB9wZ5pHrIjEb7NdCSQJV0uzUwA"
  },
  "/images/course/gpt-image-2/lesson13/02.jpeg": {
    "width": 1080,
    "height": 606,
    "blurDataURL": "data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAABQBACdASoYAA4APt1cpkyopSOiMAgBEBuJZwDE2Bb0dnU1PAdYPdkZ7tIAAM3NkU3g7jFeQDWQRBuBlGCfu147yizl/XVVNcPGA1xZeKVrvdocOVplfjMiY848NyznDTYgAAAA"
  },
  "/images/course/gpt-image-2/lesson13/03.jpeg": {
    "width": 800,
    "height": 450,
    "blurDataURL": "data:image/webp;base64,UklGRrQAAABXRUJQVlA4IKgAAACQBACdASoYAA4APt1apkyopSOiMAgBEBuJbACdMoR3ACn7EiHJknD1HZzAkcAA/rvWaz1DNEdCm7Yn9TI7RZBDpNZ1DVIN7iLhsRsf0/JSznadqsIAridiiTI3jHBpG3tvjN3492Zfove8Na4oqzfxyS+U1RY6lnsESFGDpacJW/UBtvFFHHZpSgkp6vniX7Xm0/vkpZdQeIH4zmWGWMf0uf/9mMcAAAA="
  },
  "/images/course/gpt-image-2/lesson13/04.jpeg": {
    "width": 2048,
    "height": 1360,
    "blurDataURL": "data:image/webp;base64,UklGRo4AAABXRUJQVlA4IIIAAADwAwCdASoYABAAPt1apkyopSOiMAgBEBuJYwCdAB9siYptFi2fzznAAP5klBS18pt7rBQ7N9OhugopdCtbF0djWG522EEB0icFg7jnikWl8TDlYk86P5W9X8blowqIM/YKCO9L+TRN5p5bDfBj43vhucgW091ejW9QNp6GIAh3yZAA"
  },
  "/images/course/gpt-image-2/lesson13/05-1.jpeg": {
    "width": 2048,
    "height": 1366,
    "blurDataURL": "data:image/webp;base64,UklGRngAAABXRUJQVlA4IGwAAACQBACdASoYABEAPt1cpUyopSOiMAgBEBuJZwDC+CLHoG/clTg9w5brYPxq/+AA/fy4zNV7IXqlCxNkXH2pW/JlIJUKDshRzEc2ZXvz2WOkRJ7a70FFIynsT9jHtDnNZDGFPTgXejxfihMD7AA="
  },
  "/images/course/gpt-image-2/lesson13/05-2.jpeg": {
    "width": 560,
    "height": 472,
    "blurDataURL": "data:image/webp;base64,UklGRtgAAABXRUJQVlA4IMwAAADwBQCdASoYABUAPt1orFEopaQiqAgBEBuJaACxHtB+4BSIk/5zAC3/uVqsFdnptF3wwikh5hdiAAD+r0N6fc6xFGE4pX5IYPGEbb3+V+HTKfqXQJnBxBw71NrPio4s3/JDq4Lb8/KbXrbL/FFfTfCFz9TAJ8Nk2ZefOiJp0N46lLKzjBUc+Snwlh6s67BB9dYoughMcRuhMW9XS5l7Ym/N7Vs1byxzeFjWHEPA7HTSr6RbFTNaUIPx+EpQvJ5H0AcyLCi39QEbqq9gAAA="
  },
  "/images/course/gpt-image-2/lesson13/05-3.jpeg": {
    "width": 3000,
    "height": 3000,
    "blurDataURL": "data:image/webp;base64,UklGRgoBAABXRUJQVlA4IP4AAABQBgCdASoYABgAPt1orVEopaQiqAgBEBuJagCdMoR1X03ijMjwAZrrRSwNeQoztF3YftPN7CPbQWyEAAD+7Ej9CjKMbG5c6QMb9Ja73Ox0UavFoDUNAosZHYhQTuNTntQhjHN2e+tQ/DRngCvGAHBHnozf8yoyTXrqueZLwzJCDcZdlIzF4hugZPXqUgPBWZAtWmmVq1XUoGVDFK2Kft5szaPYClsLwT0gEaYZugRJgd6CCD0q/uldD+mkGGRGaUd2Rsd/SRj4jhoqMvE9cyTRK8+fljsfTlRWc7yfosqiBfQyFOJIT3a3ijItqQRdoJh+5fBioigfKcR4eAAAAA=="
  },
  "/images/course/gpt-image-2/lesson13/07.jpeg": {
    "width": 1310,
    "height": 737,
    "blurDataURL": "data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAAAQBACdASoYAA4APt1cp00opSOiMAgBEBuJYwBUQoeh6uW8am3gkv+gAAD+8MqvZEWVdi4EK5bwut3FkubVim9M0y8ctpjoUcGsqJ+UDx9kW/vRjLLfV98/sloY4I97gJxbuX+CPpOPQlgBcvrfJ2YaPqREAAAA"
  },
  "/images/course/gpt-image-2/lesson13/08-1.jpeg": {
    "width": 800,
    "height": 448,
    "blurDataURL": "data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAADQAwCdASoYAA4APt1ep00opSOiMAgBEBuJYwAAW+uPNcgnAnD6p3AA/vaC7X+eF16Xy096jCweCpHYAMQfnZZ1U3LnaitPN5+73wJrLVENsQcIjMsgXYIAAAA="
  },
  "/images/course/gpt-image-2/lesson13/08-2.jpeg": {
    "width": 2400,
    "height": 1600,
    "blurDataURL": "data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAAAwBACdASoYABAAPt1cpkyopSOiMAgBEBuJZwC/OCHaht91pPsf/85CxcAA/lHfKF1UaceZbEQKISkgRz+U/+K8cc3R60xL1lRdbTwCRpM4Mp9QmdW+TX+uuPU9liZPmeNieI8A9X9UvLqxHz7aSEcMRvmY9o4er9gLbcoAAAA="
  },
  "/images/course/gpt-image-2/lesson13/09.jpeg": {
    "width": 2121,
    "height": 1414,
    "blurDataURL": "data:image/webp;base64,UklGRnwAAABXRUJQVlA4IHAAAADQAwCdASoYABAAPt1cpkyopSOiMAgBEBuJZACdIHADAor4M9PTbJAA/eKV0AdgGkcQqXD5jlHCwhaQAOKvbRFhqi3Lc7hxStWBTa3e7hkV3xudVb2XI7JvfMia3aIPAsLniDN6IEHCq5h+Ni0FEAAA"
  },
  "/images/course/gpt-image-2/lessonThree/01.png": {
    "width": 1086,
    "height": 1448,
    "blurDataURL": "data:image/webp;base64,UklGRkwBAABXRUJQVlA4IEABAADQBgCdASoYACAAPt1ep0yopSOiMAgBEBuJYwDG+rZBQErFbmUXSsAjGAocEtoLMmK19SkS6vQ4dLqxqBGis/gA/pOg0ivGNNn5TXwpync9++gQksCm5YN1ZnslwabjiXQBpGdV8pVw1UhdM3W8+OJrMVZvmpbgYrdVaI2POkmrxYP45FeW+TcIz1NsKg42uQ9PTbtrRTcJfdq9rW5mkWNTu5D/lUFzXQhJjVFYGjG+0K3xlrX+hw1d82mRU0kDrDC2D8g8ZSgPZsCwBjyMVHcSJKVMo/JwW6Fa7rjxYEp998Htgc4mdImSOS+tiijLmzeaSOMn1yTIioI4fIvfhFaGsu4M4nqD5OIbYMtboJ5Q6NgbvqfHpsPt9CncIe1v/Mr0hDrDG4s/I0RU5sHYOi7/s0GOeaQW6u1zNWR3QSgAAA=="
  },
  "/images/course/gpt-image-2/lessonThree/02.png": {
    "width": 1086,
    "height": 1448,
    "blurDataURL": "data:image/webp;base64,UklGRhYBAABXRUJQVlA4IAoBAADwBQCdASoYACAAPt1apUyopSOiMBgMARAbiWMAuwHcC38Kwqjl1SOtnkbe6+8n5Mt4eDacEohQuAD+3rXZj4okChiPyVSfN0/1e9B8mxa1at1lQ8ghaM/dlK20+F75g5pIJBGsJLh+7/xdVCxPpcn6i+e2UEetXXCA8NZfDi1g0CHnW0Zhih/FrAUaCVma7pguGQJjxrRiVVGnRlbZbP7FWSRwCD7l6iA5g5T5ratCc6R6OanWR14lA7/Zj8vBe/7xPbSdrqhnZkJJrwCMAo8/vM7XNZyspZlATh91edIkfQLy9fOgzdKj1ZA59H3y0+Jr9v/1wHrn64ls3vfOcPUcjFyHtRBH2eAAAA=="
  },
  "/images/course/gpt-image-2/lessonThree/03.png": {
    "width": 335,
    "height": 597,
    "blurDataURL": "data:image/webp;base64,UklGRiQBAABXRUJQVlA4IBgBAACwBgCdASoYACsAPt1ipk8opaMiKrgMARAbiWMAyy8sE5SMX5Uicd3/jAbNay+vMygMw2n0WlCfywmNNN8AAAD+9w4OOTr4C91sMxHol9T3BZ2bGP3loZDnvPdnFJZUJEuZZkdtem/1EeOh3ck+VptSi9m9WEiTa8be/pzqizirL2mppzusaJ71XTAPKeWzD1Zg4D4RiwZ4P1onhYlDrLNjto9Pg5qI6ttXS7ArkRUq5CcObuzIIDEBhX8mlJqbbCZk36WoHss5L9haSdAzAvCrlVo+XqIvJqHmVKCrC1YgTgBqndks7lfjZvfj+F5jmZA8TXHSMI552PDQ89JfI4sLAMf76M8U+8YIoT9AR6/uI3hcPIH5Z0AA"
  },
  "/images/course/gpt-image-2/lessonThree/04.png": {
    "width": 1254,
    "height": 1254,
    "blurDataURL": "data:image/webp;base64,UklGRiIBAABXRUJQVlA4IBYBAAAQBgCdASoYABgAPt1mq1EopSOiqAgBEBuJQBftXlDAazUN2zEFAEZgL31VLOQ3qTdqwPF/wXx3rgAAyfyBMF6NBLNScfigonfHKiMw1SeNmCGIZY++vgjciO01ruycER8TBam+TIodCCZ/Nq07IHPa1jDqPw06CkNBSSut8ClTPDg5tfZJZuzra691qpw5jLMdaX5gEOyoXYzlX53EjIFE936wlGcdInvMMEd9R8ZRGNNCIAoNFKoBhhQtRrt8lPZqGEd9ECGtmtd0gTsqFjdpL8FvSyH50HfXNDj5ZfGWgBFDExYn2HFmgLvjj0VaoyS76e8Qvr6ImmTuomg123Z+dY29of65S7vlPCMQNIiBQsOOUAAAAA=="
  },
  "/images/skills/ecommerce-product-page-production/ecommerce-product-page-execution.png": {
    "width": 1600,
    "height": 740,
    "blurDataURL": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAAAQAwCdASoYAAwAPt1apkyopSOiMAgBEBuJaQAAetFsCgAA/vDzE2aFREsFzd4WsH/yeuU70ScvFxcgzrUzd8TBIrO+VcxQpgAAAA=="
  },
  "/images/skills/ecommerce-product-page-production/ecommerce-product-page-execution.webp": {
    "width": 1600,
    "height": 740,
    "blurDataURL": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAAAQAwCdASoYAAwAPt1apkyopSOiMAgBEBuJaQAAetFsCgAA/vDzE2aFQ9/2Cr8i95CTAysPNEEnMDuCaZu+JgkVnfKuYofxAAA="
  },
  "/images/skills/ecommerce-product-page-production/ecommerce-product-page-file-roadmap.png": {
    "width": 1500,
    "height": 660,
    "blurDataURL": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAAAQAwCdASoYAAsAPt1cpkyopSOiMAgBEBuJaQAAetHQUAAA/vDkQ+uu2RTD/2Xkpt1Ygb0XjIsY2zzBP8jDz64EvzZzO+4LxNmNMxLGXgA="
  },
  "/images/skills/ecommerce-product-page-production/ecommerce-product-page-file-roadmap.webp": {
    "width": 1500,
    "height": 660,
    "blurDataURL": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAAAQAwCdASoYAAsAPt1apkyopSOiMAgBEBuJZwAAetD10bAA/vDkQ+uu2RTD/2Xkpt1Ygb0GEbSiH23n7asokP9E7Vz2p8oDpl4AAA=="
  },
  "/images/skills/hyperframes-collection/hyperframes-collection-execution.png": {
    "width": 1680,
    "height": 810,
    "blurDataURL": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAACQAwCdASoYAAwAPt1cpkyopSOiMAgBEBuJaVefAD3maY796GgAAP7wvWub0m2BEw/hykxB0eMQpRIbQuSFoptoCI+smwY0Tabpt2CvAbmQAA=="
  },
  "/images/skills/hyperframes-collection/hyperframes-collection-execution.webp": {
    "width": 1680,
    "height": 810,
    "blurDataURL": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAACQAwCdASoYAAwAPt1apkyopSOiMAgBEBuJaVefAD3mf2TdvftgAP7wvWtQSoQdebwSwRZMt6IedyFAmOOhn+GKvDqoIgE594c/Cve5kAA="
  },
  "/images/skills/hyperframes-collection/hyperframes-file-roadmap.png": {
    "width": 1620,
    "height": 720,
    "blurDataURL": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAADQAwCdASoYAAsAPt1apkyopSOiMAgBEBuJZwAAW/CKMJ9dffjaVYAA/vAxEkbxhqrsPmseFr3UMcmLsM1OI8h2h78TWn+Cux31ACRwAAA="
  },
  "/images/skills/hyperframes-collection/hyperframes-file-roadmap.webp": {
    "width": 1620,
    "height": 720,
    "blurDataURL": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAACwAwCdASoYAAsAPt1cpkyopSOiMAgBEBuJZwAAW/CNJ6CC/KmrwAD+8DESTOETqq6YbfK55hb3nnXfTBXBat6y+FJlPuTEJDQ0IAAA"
  },
  "/images/skills/hyperframes-collection/hyperframes-skill-dependencies.png": {
    "width": 1620,
    "height": 890,
    "blurDataURL": "data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAAAwAwCdASoYAA4APt1apkyopSOiMAgBEBuJZxwAAAh6DOKAAP7wqlbp7Qh1opLaUszpdkYtOgzyEKq850v+t8ykefRrs9KAMW0ZjOMG3NESNKJzRM/AAA=="
  },
  "/images/skills/hyperframes-collection/hyperframes-skill-dependencies.webp": {
    "width": 1620,
    "height": 890,
    "blurDataURL": "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAADQAwCdASoYAA4APt1apkyopSOiMAgBEBuJZwAAXK+NsKyHCvzUfgAA/vOp0YNAttuVVgur2RL71OavJCBavDKwGQO+fSvF2KrxITQ1g2ewlkQgAAA="
  },
  "/images/skills/marketingskills-collection/marketingskills-collection-architecture.png": {
    "width": 1800,
    "height": 1120,
    "blurDataURL": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAADQAwCdASoYAA8APt1apkyopSOiMAgBEBuJaQAAYfOegM0SlpHtmgAA/vOqCTsZLFL94P8d5AtSblVsKJwATEt433oAAA=="
  },
  "/images/skills/marketingskills-collection/marketingskills-collection-architecture.webp": {
    "width": 1800,
    "height": 1120,
    "blurDataURL": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAAAQAwCdASoYAA8APt1cpkyopSOiMAgBEBuJaV/2ADb+xKAA/vDPdLzRUBfeI/SvUf9K+WpEDMgvER8UBbRHoEh/KOAAAA=="
  },
  "/images/skills/marketingskills-collection/marketingskills-dependency-map.png": {
    "width": 1800,
    "height": 1140,
    "blurDataURL": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAACQAwCdASoYABAAPt1apkyopSOiMAgBEBuJZ2DrV5kTer2tssoAAP7wviyH32bXcaHwV22+8l8en3XnWVyI7Q8auRtTWRAA"
  },
  "/images/skills/marketingskills-collection/marketingskills-dependency-map.webp": {
    "width": 1800,
    "height": 1140,
    "blurDataURL": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAABQAwCdASoYABAAPt1cpkyopSOiMAgBEBuJZ2DrADb/X/e1oAD+8L4sh99m13Gh8FdtvxLy9muweeO3wdds46FIDa6outwA"
  },
  "/images/skills/marketingskills-collection/marketingskills-file-tools-roadmap.png": {
    "width": 1800,
    "height": 1050,
    "blurDataURL": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAADwAwCdASoYAA4APt1cpkyopSOiMAgBEBuJZwDE2CHfSfLPPeC3iR8AAP7wMZorem4VvtpK4bHbMIoG6aqf6CxuiPqLNrEocjB+x/AA"
  },
  "/images/skills/marketingskills-collection/marketingskills-file-tools-roadmap.webp": {
    "width": 1800,
    "height": 1050,
    "blurDataURL": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAADwAwCdASoYAA4APt1apkyopSOiMAgBEBuJZwDCgCHfSfLOpw6zQpgAAP7wMZorem4VvtpRG57n3IsQHRm39BY3RH1Fm1kB8JLGJsAA"
  },
  "/images/skills/marketingskills-collection/marketingskills-task-routing.png": {
    "width": 1800,
    "height": 1040,
    "blurDataURL": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAAAwAwCdASoYAA4APt1cpkyopSOiMAgBEBuJaQAAetFOVIAAAP7wvv5jEedSN0R9guiMfVZVU1ih9Lb8YrARf9AIpi/xIuAhinbNVRk2AAA="
  },
  "/images/skills/marketingskills-collection/marketingskills-task-routing.webp": {
    "width": 1800,
    "height": 1040,
    "blurDataURL": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAABQAwCdASoYAA4APt1cpkyopSOiMAgBEBuJaQAAetGxihkCAAD+8L7+YxHnUjdEfYLojH1WVVNYofS3hOJmBLFAYgkmao64rdPoSU+usAA="
  },
  "/images/skills/seo-aeo-keyword-research/skill-execution-architecture.png": {
    "width": 1600,
    "height": 420,
    "blurDataURL": "data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAAAQAwCdASoYAAcAPt1apkyopSOiMAgBEBuJZwAAetED0gAA/vECgmdbMwAMjXegAAA="
  },
  "/images/skills/seo-aeo-keyword-research/skill-execution-architecture.webp": {
    "width": 1600,
    "height": 420,
    "blurDataURL": "data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAAAQAwCdASoYAAcAPt1apkyopSOiMAgBEBuJZwAAetED0gAA/vECgmdbMwAMjXegAAA="
  },
  "/images/skills/seo-aeo-keyword-research/skill-file-roadmap.png": {
    "width": 1500,
    "height": 650,
    "blurDataURL": "data:image/webp;base64,UklGRkYAAABXRUJQVlA4IDoAAACwAgCdASoYAAsAPt1apkyopSOiMAgBEBuJZQAAeyAA/vDyQPnn9LAXaIcCer4n3AdMgjyACIloWAAA"
  },
  "/images/skills/seo-aeo-keyword-research/skill-file-roadmap.webp": {
    "width": 1500,
    "height": 650,
    "blurDataURL": "data:image/webp;base64,UklGRkYAAABXRUJQVlA4IDoAAACwAgCdASoYAAsAPt1apkyopSOiMAgBEBuJZQAAeyAA/vDyQPnn9LAXaIcCer3NfBRr5dYAREtCwAAA"
  },
  "/images/skills/seo-audit/seo-audit-execution.png": {
    "width": 1700,
    "height": 940,
    "blurDataURL": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAABQAwCdASoYAA4APt1apkyopSOiMAgBEBuJZ12AWs6TjZb8AAD+8L5tu31nW2dhQ6L8MaeMp46RJiygupOdY7HWtKyrUmAA"
  },
  "/images/skills/seo-audit/seo-audit-execution.webp": {
    "width": 1700,
    "height": 940,
    "blurDataURL": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAADwAgCdASoYAA4APt1cpkyopSOiMAgBEBuJaWM+ADdYAAD+8L5tu37gfhGqkrm+ce7gL33D2gyTrUaKQzQHcMX8Ey6Y/sIAAAA="
  },
  "/images/skills/seo-audit/seo-audit-file-roadmap.png": {
    "width": 1620,
    "height": 820,
    "blurDataURL": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAACQAwCdASoYAA0APt1apkyopSOiMAgBEBuJZ1efWIeTjcwzOpAAAP7w0f6kBO7OT57IBYJ954MZUvqv6TDTYhk0Lerd57Kz+FakDkgz1AAAAA=="
  },
  "/images/skills/seo-audit/seo-audit-file-roadmap.webp": {
    "width": 1620,
    "height": 820,
    "blurDataURL": "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAACwAwCdASoYAA0APt1apkyopSOiMAgBEBuJZ1efWIeTjcwzMc7YAAD+8NH+pATuzk+eyAWCfeeDGVL6r+kw02IZNCsqFZdFq42rA5IM9QAAAA=="
  },
  "/images/skills/seo-audit/seo-audit-reference-routing.png": {
    "width": 1620,
    "height": 920,
    "blurDataURL": "data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAACQAwCdASoYAA4APt1apkyopSOiMAgBEBuJZwAAW+lmWryEaH1YAP7wK/afe4ybznRtYffWWIK3rr5SfhbhMUAA"
  },
  "/images/skills/seo-audit/seo-audit-reference-routing.webp": {
    "width": 1620,
    "height": 920,
    "blurDataURL": "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAADQAwCdASoYAA4APt1apkyopSOiMAgBEBuJZwDImCHfBLDxQxtOTgAA/vAr0ZguIbOdWz+k29hCfWfpaEftaR5j2AA="
  },
  "/images/youtube/garry-chen/2026-03-24-TiQOnrbVje0/01-prompt-six-blocks.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAADwAgCdASoYABAAPt1cpkyopSOiMAgBEBuJZQC06DKUAAD+8BYjIXG54k1YRVKljXSVZ4rUnnsgDBPDigjyXyLAAAA="
  },
  "/images/youtube/garry-chen/2026-03-24-TiQOnrbVje0/02-prompt-quality-loop.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAADwAgCdASoYABAAPt1cpkyopSOiMAgBEBuJZQCw7C0kAAD+7/c7Gzw3OVV40DlSQ9ShpKZXPtEO4TWJIkoAAA=="
  },
  "/images/youtube/garry-chen/2026-03-28-ugKW_Dv37Bk/01-harness-five-questions.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAABQAwCdASoYABAAPt1cpkyopSOiMAgBEBuJZQCsMoAEZwtAAAD+7/fUrTZuck0+fDzP8iqMBKAAAA=="
  },
  "/images/youtube/garry-chen/2026-03-28-ugKW_Dv37Bk/02-harness-feedback-loop.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRkAAAABXRUJQVlA4IDQAAADwAgCdASoYABAAPt1cpkyopSOiMAgBEBuJZQCnFC0kAAD+79gaors0NLS2qzVTmVIxMAAA"
  },
  "/images/youtube/garry-chen/2026-04-06-b8ZmokNWjw0/01-skill-progressive-disclosure.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAADwAgCdASoYABAAPt1apkyopSOiMAgBEBuJZQDCgDKUAAD+7/fUs7C86IuRR4hgZS3sAdUttwAAAA=="
  },
  "/images/youtube/garry-chen/2026-04-06-b8ZmokNWjw0/02-skill-maintenance-loop.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAADwAgCdASoYABAAPt1apkyopSOiMAgBEBuJZQC06C0kAAD+7/fSLbjzoi6Zx+R7zVkRBSUUAAA="
  },
  "/images/youtube/garry-chen/2026-04-08--cnAz897A_0/01-coding-agent-infra.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAADwAwCdASoYABAAPt1apkyopSOiMAgBEBuJZQCw7CG/bRrewuv+/LUAAP7q5Wb3KP6hpmf2xCoaPv7qSs4Kxq3dqLEjE0sN5VjlQYAQlgI6GyMN31EiAAAA"
  },
  "/images/youtube/garry-chen/2026-04-08--cnAz897A_0/02-infra-minimum.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAADwAgCdASoYABAAPt1apkyopSOiMAgBEBuJZQC06DKUAAD+8BYlvf40NLS2hawHbJkturtIY0s13MyezMOvHGRxaGN3IlIAAAA="
  },
  "/images/youtube/garry-chen/2026-04-09-LFvsSCFVBm0/01-managed-agents-arch.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAABQAwCdASoYABAAPt1apkyopSOiMAgBEBuJZQC7ADKKy2z2AAD+8BGkWkUNLT8gjP/jz4zHESZJ1bz+lpFvwCGn2CAer4DAAAA="
  },
  "/images/youtube/garry-chen/2026-04-09-LFvsSCFVBm0/02-managed-vs-others.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAAAQAwCdASoYABAAPt1cpkyopSOiMAgBEBuJZWfkTsyVBAAA/u/zDWuXNQDI9/ZXinBPU31kA3eEhlEmj62N8HDr2td5QAAA"
  },
  "/images/youtube/garry-chen/2026-04-12-e6fdbYlUPZE/01-model-risk-scores.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAAAwAwCdASoYABAAPt1apkyopSOiMAgBEBuJZQAAW4ahniYAAP7q3H49aiRewYxi6t725YR0X9eYM0fGRPkXPzbAEAA="
  },
  "/images/youtube/garry-chen/2026-04-12-e6fdbYlUPZE/02-release-decision.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAABQAwCdASoYABAAPt1apkyopSOiMAgBEBuJZQCsAC0H6H3AAAD+7/fUvQSbnJNpQ6m3yx0Xrm5AzP0RjqrLKmjkKvLk7Nb3WRY+K+jeAAA="
  },
  "/images/youtube/garry-chen/2026-04-14-FQ81w5UO9u8/01-processing-vs-thinking.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAABwAwCdASoYABAAPt1apkyopSOiMAgBEBuJZQCsACIftLXS0AAA/urlZuIfoeAbNlCGdtIG+FIbnSicoU4YDTX0LUAAAA=="
  },
  "/images/youtube/garry-chen/2026-04-14-FQ81w5UO9u8/02-context-triage.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAAAQAwCdASoYABAAPt1cpkyopSOiMAgBEBuJZWllU0AV8gAA/u/3xT1Nt1Cu4X5vFkpDX5RNXh7A+XP0eoGtdcVNmrcQHgAA"
  },
  "/images/youtube/garry-chen/2026-04-14-FQ81w5UO9u8/03-context-budget.webp": {
    "width": 1202,
    "height": 762,
    "blurDataURL": "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAADwAgCdASoYABAAPt1cpkyopSOiMAgBEBuJZQC06C0kAAD+7/fFhHqGlp+PgmGECL1TTuDxaV1KC0DyRWhj3os2PgA="
  },
  "/images/youtube/garry-chen/2026-04-17-3e_YTF3id_8/01-degraded-or-changed.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAAAQAwCdASoYABAAPt1apkyopSOiMAgBEBuJY2fkRgATmgAA/u/31MNKozEUV14sbATWwVrW7DxiT4CN/ma1fQwtagvuAIFBTWrNNuAA"
  },
  "/images/youtube/garry-chen/2026-04-17-3e_YTF3id_8/02-reeval-workflow.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAADwAwCdASoYABAAPt1apkyopSOiMAgBEBuJYwCw7CG/jO67pXh222twAP7q3H8SB+MAMLVCO572AraY1SWgwn5EoT3mTXO6XfoWoAAA"
  },
  "/images/youtube/garry-chen/2026-04-19-MdZWB8eC83Q/01-old-prompt-debt.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAADQAgCdASoYABAAPt1apkyopSOiMAgBEBuJZQAAifQAAP7v8sKax/OiLoi5WBRInoZJtOVjWQncFlzyWtP0rM+tWUPMlCjeBOwAAA=="
  },
  "/images/youtube/garry-chen/2026-04-19-MdZWB8eC83Q/02-clean-system.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAADwAgCdASoYABAAPt1apkyopSOiMAgBEBuJZQCw7DBsAAD+8BGsIfledE3bJuJtUY0u45DoxxKNXWaLmzKgNjvsNIl0mSBH6HgU4AAA"
  },
  "/images/youtube/garry-chen/2026-04-28-WOMdoiy9Qas/01-behavior-change.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAABwAwCdASoYABAAPt1apkyopSOiMAgBEBuJZQC2yC0H4mXa3AAA/u/31Oq/IaWltcoMllA4Vtt6tQxDaRT665rUIZACEAAA"
  },
  "/images/youtube/garry-chen/2026-04-28-WOMdoiy9Qas/02-four-adjustments.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAABwAwCdASoYABAAPt1apkyopSOiMAgBEBuJZQDCgDKKwk8luAAA/u/31LwhTc5VXrPnUcnjD8Axx29WhN9DFmOz1zMN8x+uh8kRj/UAAAA="
  },
  "/images/youtube/garry-chen/2026-05-13-QHHTcYBEIEo/01-tool-matrix.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAAAwBACdASoYABAAPt1apkyopSOiMAgBEBuJZQC7ACG5+/1IlznS2GzTGAAA/urcfxIXDT4k3HpYNsDORyqVpO6cuKC8NyBLTST1YMKr40NpcMQrgAA="
  },
  "/images/youtube/garry-chen/2026-05-13-QHHTcYBEIEo/02-three-questions.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAABQAwCdASoYABAAPt1cpkyopSOiMAgBEBuJZQC06CIj2EqggAD+6tx+PVOF6bea7fLW6KQbz4oX1Jo7+RFZ/qldRhSJSAAA"
  },
  "/images/youtube/garry-chen/2026-05-24-PpeCur6fEXc/01-long-task-loop.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAAAwAwCdASoYABAAPt1apkyopSOiMAgBEBuJZWWd0AW2AYhAAP7v99SzqqzeeHDvghlH269Mt54pxXcnxUDXr6Phrfo9As0/aAA="
  },
  "/images/youtube/garry-chen/2026-05-24-PpeCur6fEXc/02-rubric-six-steps.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAADwAgCdASoYABAAPt1apkyopSOiMAgBEBuJZQCsAC0kAAD+8BYlvcUbmzSynzKMDLx0Me7h/7OEL30Ro2g8SZfC7UAAAA=="
  },
  "/images/youtube/garry-chen/2026-05-31-Yzpx4Xaigms/01-planning-three-layers.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAADwAgCdASoYABAAPt1apkyopSOiMAgBEBuJZQCw7C0kAAD+7/fSLbjzoi4qH3diyNTHoUZpg3n8d0+jGMAAAA=="
  },
  "/images/youtube/garry-chen/2026-05-31-Yzpx4Xaigms/02-planning-four-steps.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAABwAwCdASoYABAAPt1apkyopSOiMAgBEBuJZQCsACIftNK3uAAA/urcfxIJNOnzl4onq5TpQeFAmHItRdEK+Eo+vZvK8TZgAAA="
  },
  "/images/youtube/garry-chen/2026-06-07-4fpZhuJuIls/01-workflow-architecture.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAABQAwCdASoYABAAPt1apkyopSOiMAgBEBuJZQC06CIfxTO9AAD+6tx/Egk06ZEeuPZ+yHQVnGjO9HH4V2EwgaMYAAA="
  },
  "/images/youtube/garry-chen/2026-06-07-4fpZhuJuIls/02-workflow-decision.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAABQAwCdASoYABAAPt1apkyopSOiMAgBEBuJZQCw7DKK2VHaAAD+7/MNZfNzkm3jRdQFLz/7Q/IVkgFMwGtlbbLdiY+AYAAA"
  },
  "/images/youtube/garry-chen/2026-06-11-KNP9Mr1rUQY/01-brief-five-fields.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAACwAgCdASoYABAAPt1cpkyopSOiMAgBEBuJZQAAeyAA/vAP45PjzoZNwQc4mLXIgZYCrEL2sksm+CmOiFUAAA=="
  },
  "/images/youtube/garry-chen/2026-06-11-KNP9Mr1rUQY/02-four-stages.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAAAQAwCdASoYABAAPt1apkyopSOiMAgBEBuJZWd7S0eTmgAA/u/31LOszom7blVC0PrTNm6Qu308ADypFELF9/SbSsII+DDANB4AAA=="
  },
  "/images/youtube/garry-chen/2026-06-14-xFPiU5sit7g/01-codex-environment.webp": {
    "width": 1202,
    "height": 762,
    "blurDataURL": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAADwAgCdASoYABAAPt1cpkyopSOiMAgBEBuJZWhwAD3wAAD+7/M8FPYXx6/cuVlq6edaeySmmB7PyUoGY16AooNlxXnYAA=="
  },
  "/images/youtube/garry-chen/2026-06-14-xFPiU5sit7g/02-codex-case.webp": {
    "width": 1202,
    "height": 762,
    "blurDataURL": "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAABQAwCdASoYABAAPt1apkyopSOiMAgBEBuJZQCsACIftKFKAAD+6uVm4h+h5qMHFN+qzSFy4UiaL+Jd4pVAAA=="
  },
  "/images/youtube/garry-chen/2026-07-01-kGYFSDd-ZVY/01-loop-cycle.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAAAQAwCdASoYABAAPt1apkyopSOiMAgBEBuJZWllS0eTmgAA/u/31LOt3OVV3E5iu0wHJRJsPKRqLW/jqtEMfJgA"
  },
  "/images/youtube/garry-chen/2026-07-01-kGYFSDd-ZVY/02-loop-relations.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAAAQAwCdASoYABAAPt1cpkyopSOiMAgBEBuJZWhwU0ATmgAA/vAVjx+50g9kNQEzGbXfrN9ofT7rAlXrSntuOehfY202QOAA"
  },
  "/images/youtube/garry-chen/2026-07-07-5XeVLt9WejM/01-typed-vs-voice.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAADwAgCdASoYABAAPt1cpkyopSOiMAgBEBuJZQC7ADKUAAD+8BYl60pDc5JrSant5rLnNf0kCynC/62LK2TKuw5NBp4U4AAA"
  },
  "/images/youtube/garry-chen/2026-07-07-5XeVLt9WejM/02-voice-workflow.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAAAQAwCdASoYABAAPt1apkyopSOiMAgBEBuJZWhwUI8TmgAA/u/w0GjMTPdN2+pfsTJT3uNqeJJ19YcdF1t8O/oM7djojFrv7MAAAA=="
  },
  "/images/youtube/garry-chen/2026-07-10-GzHfE50N8x4/01-agent-system-layers.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRkAAAABXRUJQVlA4IDQAAAAwAwCdASoYABAAPt1cpkyopSOiMAgBEBuJZwC7ACG5xrCAAP7q5Wbosid1/0Uj124AHwAA"
  },
  "/images/youtube/garry-chen/2026-07-10-GzHfE50N8x4/02-agent-risk-to-structure.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAADwAgCdASoYABAAPt1cpkyopSOiMAgBEBuJZwC06C0kAAD+7/fFjdwhpafj2gLdiP9SNgeAAAA="
  },
  "/images/youtube/garry-chen/2026-07-22-aR97E7aKEgg/01-grill-me-flow.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAAAQAwCdASoYABAAPt1cpkyopSOiMAgBEBuJZWapTsyVBAAA/u/31LOsRM907UfTTojepNSMnIkSK3OiCn3nAx7LsHdLPAAA"
  },
  "/images/youtube/garry-chen/2026-07-22-aR97E7aKEgg/02-two-routes.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAABwAwCdASoYABAAPt1apkyopSOiMAgBEBuJZQC+SCIj1f2OF8AA/urcfxIMB0lnll19wZ6HjQV3ccNKEiIhR4AA"
  },
  "/images/youtube/garry-chen/2026-07-26-XTCP1qoa3cc/01-mcp-connection-boundary.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAADwAgCdASoYABAAPt1cpkyopSOiMAgBEBuJZQCsAC0kAAD+7/fSVe4NzkmoOk1iPrgykPYgAAA="
  },
  "/images/youtube/garry-chen/2026-07-26-XTCP1qoa3cc/02-mcp-safety-checklist.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRj4AAABXRUJQVlA4IDIAAADwAgCdASoYABAAPt1cpkyopSOiMAgBEBuJZwCuHC0kAAD+7/fFjdwbnKq8II71EGAAAA=="
  },
  "/images/youtube/garry-chen/2026-07-30-wj7mHCviMvs/01-rules-three-layers.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAABwAwCdASoYABAAPt1apkyopSOiMAgBEBuJZwC7ACFrxQ6m/gAA/urlZvXg4lYUAWiPJvw9opGA/cfLCzBoXtjn1G7aEUtfCIH+tQAA"
  },
  "/images/youtube/garry-chen/2026-07-30-wj7mHCviMvs/02-what-to-keep-or-delete.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAADwAgCdASoYABAAPt1apkyopSOiMAgBEBuJZQCsAC0kAAD+7/fudAV50RcxJO7PEiHV9aMvIzDwg8y0BMjnHQrwDhMicAAA"
  },
  "/images/youtube/garry-chen/2026-08-02-h7abDtqN9gs/01-spec-three-pillars.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAABQAwCdASoYABAAPt1apkyopSOiMAgBEBuJZQCw7DKKy26Y4AD+7/fUs7C86Iuhrgz/fHRENNk6Q1KgYtLCleQBmMSAbgAA"
  },
  "/images/youtube/garry-chen/2026-08-02-h7abDtqN9gs/02-spec-review-loop.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAAAQAwCdASoYABAAPt1apkyopSOiMAgBEBuJZWllTsyV8gAA/u/zDWWF+x5sPw6ziVE0xi4TfLrMlOvuEdzQlA/oAAA="
  },
  "/images/youtube/garry-chen/2026-08-16-rLNGSDYkK-w/01-hook-event-pipeline.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRkAAAABXRUJQVlA4IDQAAADwAgCdASoYABAAPt1apkyopSOiMAgBEBuJZQC7ADBsAAD+7/c7F3m5yTUM+oVNmNgSs+AA"
  },
  "/images/youtube/garry-chen/2026-08-16-rLNGSDYkK-w/02-hook-safety-gates.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRkYAAABXRUJQVlA4IDoAAADwAgCdASoYABAAPt1cpkyopSOiMAgBEBuJZQCo9C0kAAD+7/fUs7C86Ju1aruoUhD4sbF/gCtaAAAA"
  },
  "/images/youtube/garry-chen/2026-08-19-d4329xvSDK4/01-context-layers.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAABwAwCdASoYABAAPt1apkyopSOiMAgBEBuJZQC7ACIj26+YwQAA/urce/+KtAulGF/dtG4EAAA="
  },
  "/images/youtube/garry-chen/2026-08-19-d4329xvSDK4/02-context-compaction-loop.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAABQAwCdASoYABAAPt1cpkyopSOiMAgBEBuJZQC06CIftWV0AAD+6tx/Egk0of+/JHGUrS/+nAA="
  },
  "/images/youtube/garry-chen/2026-08-22-CKKJuFVMvXQ/01-graph-layers.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAAAQAwCdASoYABAAPt1cpkyopSOiMAgBEBuJZWi2S0eTmgAA/u/zNAwbdQr57p/lZJgL+JK5Uy1uul6PFWDxREkYGeAAAA=="
  },
  "/images/youtube/garry-chen/2026-08-22-CKKJuFVMvXQ/02-travel-graph-case.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAABQAwCdASoYABAAPt1cpkyopSOiMAgBEBuJZQC7ACG/iKqYAAD+6tx/EgfjAEIUxkH3KcWhtmaWMP7JKrG+skCVKLpWv2YKvf0YAA=="
  },
  "/images/youtube/garry-chen/2026-08-26-Mhq6IS2vSQM/01-browser-entry-choices.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAABQAwCdASoYABAAPt1apkyopSOiMAgBEBuJYwCsACG7pgnCAAD+6tx/EgfjHS/OVolvQWcI4HveJb7WuBWPj9DwcFU5dzKYvsPH5Dr8wAA="
  },
  "/images/youtube/garry-chen/2026-08-26-Mhq6IS2vSQM/02-browser-safety-case.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAADwAgCdASoYABAAPt1apkyopSOiMAgBEBuJZQC2yDBsAAD+7/fHEVUvOibtvrvzUODSMkXa6Cs5l/4OFmmBNjYcGZPpR3zYAAA="
  },
  "/images/youtube/garry-chen/2026-08-29-t9WA-BkLUps/01-cia-security-map.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAABwAwCdASoYABAAPt1apkyopSOiMAgBEBuJZQC06CG/Qj9mWQAA/urlc2uw8bypnST6rTC5siObxvUCOgtF3OLQrYS5fhYA"
  },
  "/images/youtube/garry-chen/2026-08-29-t9WA-BkLUps/02-two-vulnerabilities.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAABQAwCdASoYABAAPt1apkyopSOiMAgBEBuJZQCzgC0H3TOSgAD+7/fHJ7CBKGlpbWCtM55Nk5QtBGmCw0/Zqh1WcGLDBGx63YYh/AAA"
  },
  "/images/youtube/garry-chen/2026-08-30-ExWlrAQrfdc/01-leak-response-order.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAADwAwCdASoYABAAPt1apkyopSOiMAgBEBuJZQCw7CHw32pFKYX4YdAAAP7q3H23vh5XaBdis5KlQCHmzAj5gdez99BXrsNLq2JQqmAA"
  },
  "/images/youtube/garry-chen/2026-08-30-ExWlrAQrfdc/02-leak-checklist-case.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAADwAgCdASoYABAAPt1apkyopSOiMAgBEBuJZQC06DKUAAD+7/M2+pm5yqvnMOp/OgeU1EC0UvdWH9SaPtVDD0AixlI5Nxr1AAA="
  },
  "/images/youtube/garry-chen/2026-09-02-Z-4AsgTYv2c/01-instruction-debt.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAABQAwCdASoYABAAPt1apkyopSOiMAgBEBuJYwAAidoFm1I4AAD+7/fUs7DA7b8xO+It2SezwOT4pEqibG0mOcAC2JTWyfYl1gA="
  },
  "/images/youtube/garry-chen/2026-09-02-Z-4AsgTYv2c/02-ablation-eval-loop.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAAAwAwCdASoYABAAPt1apkyopSOiMAgBEBuJZQAAXKOp0RgAAP7q3H8SCTTq+B4XkIJ+nskryaqUN3kFkSINj7d8uK87AAAA"
  },
  "/images/youtube/garry-chen/2026-09-08-UWdn0w-fbzQ/01-eval-three-layers.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAABQAwCdASoYABAAPt1apkyopSOiMAgBEBuJZQC7ACIj1gmkAAD+6tx/EglLM3jPuCR26cawVYtxZLUtXBzMecPRnuZKgAAA"
  },
  "/images/youtube/garry-chen/2026-09-08-UWdn0w-fbzQ/02-eval-rubric.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAADwAgCdASoYABAAPt1apkyopSOiMAgBEBuJZQCw7C0kAAD+7/M8F8Ruck2foY2hMhN9fX3XY5Gk7xO+pAeAAA=="
  },
  "/images/youtube/garry-chen/2026-09-12-dwGn39M5oX8/01-auto-mode-data.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAADwAgCdASoYABAAPt1apkyopSOiMAgBEBuJZQC7ADKUAAD+7/fUvQSbnJNoU1INgEU3C/7ntJQSdgDfVnKrOhuXyISvAAAA"
  },
  "/images/youtube/garry-chen/2026-09-12-dwGn39M5oX8/02-permission-boundary.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAABQAwCdASoYABAAPt1apkyopSOiMAgBEBuJZQC7ADKK3RuIAAD+7/fHEqybnKq8h4+lb5Dm8JXdd2lCrtZ93P+hyUoq5V5wAAA="
  },
  "/images/youtube/garry-chen/2026-10-03-xs6-p7fFYH8/01-effort-and-stop.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAABwAwCdASoYABAAPt1cpkyopSOiMAgBEBuJZQCo9CG7zHmgnUAA/urcfxIH4x1g95/aGNQJZMrtySkPnjYcSM+sWDefGp0TgAA="
  },
  "/images/youtube/garry-chen/2026-10-03-xs6-p7fFYH8/02-upgrade-cleanup.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAADwAgCdASoYABAAPt1apkyopSOiMAgBEBuJZWhwAD3wAAD+7/fFjdb/TNERdo9uu97cLPyGdh4+dLSp+fRUwJQMAAA="
  },
  "/images/youtube/garry-chen/2026-10-22-29F96QJEf6o/01-claude-work-loop.webp": {
    "width": 1202,
    "height": 762,
    "blurDataURL": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAABQAwCdASoYABAAPt1cpkyopSOiMAgBEBuJZQCsACG653XbAAD+6uVm4e4USrQewvmXMjG8je98DMPyvg5C7xJF+MAAAA=="
  },
  "/images/youtube/garry-chen/2026-10-22-29F96QJEf6o/02-interview-case.webp": {
    "width": 1202,
    "height": 762,
    "blurDataURL": "data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAABwAwCdASoYABAAPt1apkyopSOiMAgBEBuJZQCw7CG7P7QWwAAA/urlZuHoGSFUHp50jcuMO+JNElSUXJdbcAAA"
  },
  "/images/youtube/garry-chen/2026-10-28-YM-6-QhGHgI/01-rag-overview.webp": {
    "width": 1922,
    "height": 1082,
    "blurDataURL": "data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAAAwBACdASoYAA4APt1apkyopSOiMAgBEBuJZACdIDZDA30i5rUPCCsE01gA/uDE5sTWRXNX/MMBKViALcxF6J7UHwRSIUOZWgsxWiulCSTL+owBWQSOJEBv2rZc9IwQKjdHOAAA"
  },
  "/images/youtube/garry-chen/2026-10-28-YM-6-QhGHgI/02-rag-phases.webp": {
    "width": 1922,
    "height": 1082,
    "blurDataURL": "data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAACQAwCdASoYAA4APt1apkyopSOiMAgBEBuJYwC0+f/gWl7t9HeAAP7vcc1kH7Utucxv3saswW0iwTJV6rsX5AKYunQclo5HAeRsQl91nwfyOP1hphDlOzgAAAA="
  },
  "/images/youtube/garry-chen/2026-11-11-ZJkfmrbmuFg/01-memory-four-layers.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAAAQAwCdASoYABAAPt1apkyopSOiMAgBEBuJZ2R5U0ATmgAA/vAWP2oWe3LWicQ7uTI0EOy5Sv23SAluu7Y8TJouZKU2VhnVQb/EAA=="
  },
  "/images/youtube/garry-chen/2026-11-11-ZJkfmrbmuFg/02-memory-judge.webp": {
    "width": 2402,
    "height": 1522,
    "blurDataURL": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAABwAwCdASoYABAAPt1cpkyopSOiMAgBEBuJZQCsAC0LfUdYNgAA/u/zO+Yrzoi5VSba4P+zyJBf0dWlfDWsft1kMaEkEgGuAwAAAA=="
  },
  "/images/youtube/garry-chen/2026-11-11-ZJkfmrbmuFg/03-memory-promotion.webp": {
    "width": 1202,
    "height": 762,
    "blurDataURL": "data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAADwAgCdASoYABAAPt1apkyopSOiMAgBEBuJZQC06C0kAAD+7/euWwgdt+YmZmf1I2yphW1e2EBssbZUvbfgAAAA"
  },
  "/logo-mark-512.png": {
    "width": 512,
    "height": 512,
    "blurDataURL": "data:image/webp;base64,UklGRj4CAABXRUJQVlA4WAoAAAAQAAAAFwAAFwAAQUxQSAgBAAABkLpt2/HJ8t+x7TbRnklq1tqott1sK3k32Y67ybbtNHivu/3e93f8JiImwAx83cpVNaFIuagLraPTQrBKN4fMGxIXghn8QvrYZkxYcMv7QJL6V8TtKw1morzQw6kgoj9JAiHgbIwvrQsJkADuxCZ6dj6VH9Cjas+CP0hIAgEnjDtq0yEJOQJPVbsSJnxBWDzv9he4zIjDBEoKmDnZeNNrbgEKhJuTtjd5TFb5ZxfYPm7Pq/A0HvjOSxCw7Snqa3FNWPi/vweLVz+Pu9rfPD7+BgHCgs5+TnPRBxaLlQV4vN84Y6+8kvDa+0f2hrtMXO0TIUBwumBTngkyJr9h0fr16+dV10SZgQZWUDggEAEAALAFAJ0BKhgAGAA+3WSoT6ilI6IoCqkQG4liDqgSXGuZWO0aCEA1ZwwKRUjfORX/oaqGEbmKAAD9z2BElWHfONanTRTXy2AgCXwKUtqhux2sBw0byNUi2ufFX4bHPeClvlRIFerzM89GZ544r+dcVlKpoNbC1M42odTdC8sf//6Z0j78bOIfGMYT8WuPqPfWmxFu40mr6Z9wZkjq5wt4C8AYVKicm66X6wCuDRJUXdu8/KtTJrss8ehrHdviZ3G0xBRDnHVSFK/RAvHuW609+lKZ68bW7gIxxr2t2tbk11vNYfEzF+pMJqznFZN3W+OCUlxM5ds3/Y/1tZxigHygfpBBsoRVxd/OhULWgBa8/gAA"
  }
};

/** 拿不到元数据时返回 undefined —— 调用方据此退回无占位行为。 */
export function getImageMeta(src: string): ImageMeta | undefined {
  return IMAGE_MANIFEST[src];
}
