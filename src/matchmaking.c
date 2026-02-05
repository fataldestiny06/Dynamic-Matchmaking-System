#include "matchmaking.h"
#include "tree.h"
#include <math.h>
#include <stdio.h>
#include <stdlib.h>

#define BASE_RANGE 50
#define RANGE_EXPANSION 10
int total_matches = 0;
int total_wait_time = 0;
int total_skill_gap = 0;

Node *root = NULL;

/* Add player to BST */
void add_player(int id, int mmr, int time) {
  Player p;
  p.id = id;
  p.mmr = mmr;
  p.join_time = time;

  root = insert(root, p);
}

void matchmaking_tick(int current_time) {
  if (!root)
    return;

  Node *node = root;

  while (node) {
    Player p = node->player;
    int wait_time = current_time - p.join_time;
    int range = BASE_RANGE + wait_time * RANGE_EXPANSION;

    Node *left = find_predecessor(root, p.mmr);
    Node *right = find_successor(root, p.mmr);

    if (left) {
      int gap = abs(left->player.mmr - p.mmr);
      if (gap <= range) {
        printf("[MATCH] Time=%d | P%d(%d) vs P%d(%d)\n", current_time, p.id,
               p.mmr, left->player.id, left->player.mmr);

        total_matches++;
        total_wait_time += wait_time;
        total_skill_gap += gap;

        root = delete_node(root, p.mmr);
        root = delete_node(root, left->player.mmr);
        return;
      }
    }

    if (right) {
      int gap = abs(right->player.mmr - p.mmr);
      if (gap <= range) {
        printf("[MATCH] Time=%d | P%d(%d) vs P%d(%d)\n", current_time, p.id,
               p.mmr, right->player.id, right->player.mmr);

        total_matches++;
        total_wait_time += wait_time;
        total_skill_gap += gap;

        root = delete_node(root, p.mmr);
        root = delete_node(root, right->player.mmr);
        return;
      }
    }

    node = node->left;
  }
}
