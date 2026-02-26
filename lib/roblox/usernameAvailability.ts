async function getCsrfToken() {
  const res = await fetch("https://www.roblox.com/");
  const data = await res.text();
  let csrfToken = null;

  new HTMLRewriter()
    .on("meta[name=csrf-token]", {
      element(el) {
        csrfToken = el.getAttribute("data-token");
      },
    })
    .transform(data);

  return csrfToken;
}

export async function isRobloxUsernameAvailable(username: string) {
  const csrfToken = (await getCsrfToken()) ?? "";
  const response = await fetch(
    "https://auth.roblox.com/v1/usernames/validate",
    {
      method: "post",
      headers: {
        Host: "auth.roblox.com",
        Pragma: "no-cache",
        "Cache-Control": "no-cache",
        "x-csrf-token": csrfToken,
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/144.0.0.0 Safari/537.36",
        Accept: "application/json, text/plain, */*",
        "Content-Type": "application/json;charset=UTF-8",
        Origin: "https://www.roblox.com",
        Referer: "https://www.roblox.com/",
        "Accept-Encoding": "gzip, deflate, br, zstd",
      },
      body: JSON.stringify({
        context: "Signup",
        username,
        birthday: "2000-03-23T23:00:00.000Z",
      }),
    },
  );

  const data = await response.json();

  return data;
}
