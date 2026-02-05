#include "tree.h"
#include <stdlib.h>

Node *new_node(Player p) {
  Node *node = malloc(sizeof(Node));
  node->player = p;
  node->left = NULL;
  node->right = NULL;
  return node;
}

Node *insert(Node *root, Player p) {
  if (!root)
    return new_node(p);

  if (p.mmr < root->player.mmr)
    root->left = insert(root->left, p);
  else
    root->right = insert(root->right, p);

  return root;
}

Node *find_predecessor(Node *root, int mmr) {
  Node *res = NULL;
  while (root) {
    if (mmr > root->player.mmr) {
      res = root;
      root = root->right;
    } else {
      root = root->left;
    }
  }
  return res;
}

Node *find_successor(Node *root, int mmr) {
  Node *res = NULL;
  while (root) {
    if (mmr < root->player.mmr) {
      res = root;
      root = root->left;
    } else {
      root = root->right;
    }
  }
  return res;
}

Node *min_value_node(Node *node) {
  while (node && node->left)
    node = node->left;
  return node;
}

Node *delete_node(Node *root, int mmr) {
  if (!root)
    return root;

  if (mmr < root->player.mmr)
    root->left = delete_node(root->left, mmr);
  else if (mmr > root->player.mmr)
    root->right = delete_node(root->right, mmr);
  else {
    if (!root->left) {
      Node *temp = root->right;
      free(root);
      return temp;
    } else if (!root->right) {
      Node *temp = root->left;
      free(root);
      return temp;
    }

    Node *temp = min_value_node(root->right);
    root->player = temp->player;
    root->right = delete_node(root->right, temp->player.mmr);
  }
  return root;
}
int tree_size(Node *root) {
  if (!root)
    return 0;
  return 1 + tree_size(root->left) + tree_size(root->right);
}
