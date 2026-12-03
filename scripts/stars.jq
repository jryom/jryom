if type != "array" or length == 0 then error("No starred repositories returned") else
  .[:15][] |
  .name as $name |
  ((.description // "") | gsub("\\s+"; " ") | gsub("^\\s+|\\s+$"; "")) as $description |
  (100 - ($name | length) - 2) as $available |
  "- [\($name)](\(.html_url))" +
  if $description == "" or $available <= 0 then ""
  else
    ": <em>" +
    (if ($description | length) > $available then
      ($description[:($available - 1)] | rtrimstr(" ")) + "…"
    else $description end | @html) +
    "</em>"
  end
end
