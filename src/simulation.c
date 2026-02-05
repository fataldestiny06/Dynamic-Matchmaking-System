#include <stdlib.h>
#include "matchmaking.h"

/* Generate simulated players */
void generate_bots(int count, int time, int* id) {
    for (int i = 0; i < count; i++) {
        int mmr = 800 + rand() % 800;
        add_player((*id)++, mmr, time);
    }
}
