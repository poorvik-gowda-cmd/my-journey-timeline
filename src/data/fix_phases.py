import re
with open('phases_output.js', 'r', encoding='utf-8') as f: text = f.read()
match = re.search(r'  phases: \[\n(.*?)\n  \],', text, re.DOTALL)
items_text = match.group(1)
items = re.split(r'    \},\n|    \}', items_text)
items = [i for i in items if i.strip()]
parsed_items = []
for idx, item in enumerate(items):
    title_match = re.search(r'title: "(.*?)",', item)
    title = title_match.group(1) if title_match else str(idx)
    parsed_items.append({'original_idx': idx, 'title': title, 'text': item + '    }'})
keep_indices = list(range(14)) + list(range(20, 27))
kept_items = [parsed_items[i] for i in keep_indices if i < len(parsed_items)]
final_js = '  phases: [\n'
for new_id, item in enumerate(kept_items, 1):
    new_text = re.sub(r'id: \d+,', f'id: {new_id},', item['text'])
    final_js += new_text
    if new_id < len(kept_items): final_js += ',\n'
    else: final_js += '\n'
final_js += '  ],'
with open('story.js', 'r', encoding='utf-8') as f: story_content = f.read()
start_idx = story_content.find('  phases: [')
end_idx = story_content.find('  ],\n  bio: {')
if start_idx != -1 and end_idx != -1:
    new_story_content = story_content[:start_idx] + final_js + '\n  bio: {' + story_content[end_idx + len('  ],\n  bio: {'):]
    with open('story.js', 'w', encoding='utf-8') as f: f.write(new_story_content)
    print('Successfully updated story.js with deduplicated phases.')
else:
    print('Indices not found.')
