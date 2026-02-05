#ifndef MATCHMAKING_H
#define MATCHMAKING_H

void add_player(int id, int mmr, int time);
void matchmaking_tick(int current_time);
extern int total_matches;
extern int total_wait_time;
extern int total_skill_gap;


#endif
