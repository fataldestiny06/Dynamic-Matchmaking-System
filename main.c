#include "include/matchmaking.h"
#include "include/tree.h" // <-- add this
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

void generate_bots(int count, int time, int *id);

extern Node *root; // access the BST root

int main() {
  srand(time(NULL));

  int current_time = 0;
  int id = 1;

  for (current_time = 0; current_time < 100; current_time++) {
    generate_bots(rand() % 6, current_time, &id);
    matchmaking_tick(current_time);

    /* Print pool size every 10 units of time */
    if (current_time % 10 == 0) {
      printf("[STATUS] Time=%d | Pool Size=%d\n", current_time,
             tree_size(root));
    }
  }

  printf("\n=== FINAL METRICS ===\n");
  printf("Total Matches: %d\n", total_matches);

  if (total_matches > 0) {
    printf("Average Waiting Time: %.2f\n",
           (float)total_wait_time / total_matches);
    printf("Average Skill Gap: %.2f\n", (float)total_skill_gap / total_matches);
  }

  return 0;
}
