#ifndef TREE_H
#define TREE_H

#include "player.h"

typedef struct Node {
  Player player;
  struct Node *left;
  struct Node *right;
} Node;

/* BST operations */
Node *insert(Node *root, Player p);
Node *delete_node(Node *root, int mmr);
Node *find_predecessor(Node *root, int mmr);
Node *find_successor(Node *root, int mmr);
int tree_size(Node *root);

#endif
