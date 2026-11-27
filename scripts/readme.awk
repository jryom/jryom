BEGIN       {p=1}
    /stars_begin/   {print;if (system("bash -o pipefail -c 'curl -fsS --max-time 30 https://api.github.com/users/jryom/starred | jq -er \"if type == \\\"array\\\" and length > 0 then .[:15][] | \\\"- [\\\" + .full_name + \\\"](\\\" + .html_url + \\\"): <em>\\\" + (.description // \\\"\\\") + \\\"</em>\\\" else error(\\\"No starred repositories returned\\\") end\"'") != 0) exit 1;p=0}
    /stars_end/     {p=1}
    /tracks_begin/   {print;if (system("node scripts/music.mjs tracks") != 0) exit 1;p=0}
    /tracks_end/     {p=1}
    /artists_begin/   {print;if (system("node scripts/music.mjs artists") != 0) exit 1;p=0}
    /artists_end/     {p=1}
    p
