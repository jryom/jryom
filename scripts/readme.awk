BEGIN { printing = 1 }

/stars_begin/ {
    print
    command = "bash -o pipefail -c 'curl -fsS --max-time 30 -H \"Authorization: Bearer $GITHUB_TOKEN\" https://api.github.com/users/jryom/starred | jq -er -f scripts/stars.jq'"
    if (system(command) != 0) exit 1
    printing = 0
}

/<!-- (tracks|artists)_begin -->/ {
    print
    section = $0
    sub(/^.*<!-- /, "", section)
    sub(/_begin.*$/, "", section)
    if (system("node scripts/music.mjs " section) != 0) exit 1
    printing = 0
}

/<!-- (stars|tracks|artists)_end -->/ { printing = 1 }
printing { print }
