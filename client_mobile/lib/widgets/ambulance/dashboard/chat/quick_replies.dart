import 'package:material_ui/material_ui.dart';

class QuickReplies extends StatelessWidget {
  final List<String> replies;
  final ValueChanged<String> onSelected;

  const QuickReplies({
    super.key,
    required this.replies,
    required this.onSelected,
  });

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      height: 39,
      child: ListView.separated(
        scrollDirection: Axis.horizontal,
        itemCount: replies.length,
        separatorBuilder: (_, __) => const SizedBox(width: 7),
        itemBuilder: (context, index) {
          return InkWell(
            borderRadius: BorderRadius.circular(25),
            onTap: () => onSelected(replies[index]),
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 13, vertical: 9),
              decoration: BoxDecoration(
                color: const Color(0xFFDCD3EA),
                borderRadius: BorderRadius.circular(25),
              ),
              child: Text(
                replies[index],
                style: const TextStyle(
                  fontSize: 11,
                  fontWeight: FontWeight.w600,
                  color: Color(0xFF393044),
                ),
              ),
            ),
          );
        },
      ),
    );
  }
}
