.class public final Lcom/dsh/mobile/MemoryGuard$tick$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/MemoryGuard;-><init>(Landroid/content/Context;Lsy0;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/dsh/mobile/MemoryGuard;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/MemoryGuard;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/MemoryGuard$tick$1;->this$0:Lcom/dsh/mobile/MemoryGuard;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public run()V
    .locals 10

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/MemoryGuard$tick$1;->this$0:Lcom/dsh/mobile/MemoryGuard;

    .line 2
    .line 3
    invoke-static {v0}, Lcom/dsh/mobile/MemoryGuard;->access$getRunning$p(Lcom/dsh/mobile/MemoryGuard;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 11
    .line 12
    .line 13
    move-result-wide v0

    .line 14
    iget-object v2, p0, Lcom/dsh/mobile/MemoryGuard$tick$1;->this$0:Lcom/dsh/mobile/MemoryGuard;

    .line 15
    .line 16
    invoke-static {v2}, Lcom/dsh/mobile/MemoryGuard;->access$rssKb(Lcom/dsh/mobile/MemoryGuard;)J

    .line 17
    .line 18
    .line 19
    move-result-wide v2

    .line 20
    const-wide/16 v4, 0x0

    .line 21
    .line 22
    cmp-long v4, v2, v4

    .line 23
    .line 24
    iget-object v5, p0, Lcom/dsh/mobile/MemoryGuard$tick$1;->this$0:Lcom/dsh/mobile/MemoryGuard;

    .line 25
    .line 26
    const-wide/16 v6, 0x3e8

    .line 27
    .line 28
    if-gtz v4, :cond_1

    .line 29
    .line 30
    invoke-static {v5}, Lcom/dsh/mobile/MemoryGuard;->access$getHandler$p(Lcom/dsh/mobile/MemoryGuard;)Landroid/os/Handler;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    invoke-virtual {v0, p0, v6, v7}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 35
    .line 36
    .line 37
    return-void

    .line 38
    :cond_1
    invoke-static {v5}, Lcom/dsh/mobile/MemoryGuard;->access$getSamples$p(Lcom/dsh/mobile/MemoryGuard;)Lpa;

    .line 39
    .line 40
    .line 41
    move-result-object v4

    .line 42
    invoke-static {v0, v1}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 43
    .line 44
    .line 45
    move-result-object v5

    .line 46
    invoke-static {v2, v3}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 47
    .line 48
    .line 49
    move-result-object v8

    .line 50
    new-instance v9, Li12;

    .line 51
    .line 52
    invoke-direct {v9, v5, v8}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 53
    .line 54
    .line 55
    invoke-virtual {v4, v9}, Lpa;->addLast(Ljava/lang/Object;)V

    .line 56
    .line 57
    .line 58
    iget-object v4, p0, Lcom/dsh/mobile/MemoryGuard$tick$1;->this$0:Lcom/dsh/mobile/MemoryGuard;

    .line 59
    .line 60
    invoke-static {v4, v0, v1}, Lcom/dsh/mobile/MemoryGuard;->access$prune(Lcom/dsh/mobile/MemoryGuard;J)V

    .line 61
    .line 62
    .line 63
    iget-object v4, p0, Lcom/dsh/mobile/MemoryGuard$tick$1;->this$0:Lcom/dsh/mobile/MemoryGuard;

    .line 64
    .line 65
    invoke-static {v4}, Lcom/dsh/mobile/MemoryGuard;->access$baselineKb(Lcom/dsh/mobile/MemoryGuard;)J

    .line 66
    .line 67
    .line 68
    move-result-wide v4

    .line 69
    iget-object v8, p0, Lcom/dsh/mobile/MemoryGuard$tick$1;->this$0:Lcom/dsh/mobile/MemoryGuard;

    .line 70
    .line 71
    invoke-static {v8, v2, v3, v4, v5}, Lcom/dsh/mobile/MemoryGuard;->access$overRelative(Lcom/dsh/mobile/MemoryGuard;JJ)Z

    .line 72
    .line 73
    .line 74
    move-result v8

    .line 75
    const/4 v9, 0x0

    .line 76
    if-nez v8, :cond_2

    .line 77
    .line 78
    iget-object v8, p0, Lcom/dsh/mobile/MemoryGuard$tick$1;->this$0:Lcom/dsh/mobile/MemoryGuard;

    .line 79
    .line 80
    invoke-static {v8, v2, v3}, Lcom/dsh/mobile/MemoryGuard;->access$overAbsolute(Lcom/dsh/mobile/MemoryGuard;J)Z

    .line 81
    .line 82
    .line 83
    move-result v8

    .line 84
    if-nez v8, :cond_2

    .line 85
    .line 86
    iget-object v8, p0, Lcom/dsh/mobile/MemoryGuard$tick$1;->this$0:Lcom/dsh/mobile/MemoryGuard;

    .line 87
    .line 88
    invoke-static {v8, v0, v1, v2, v3}, Lcom/dsh/mobile/MemoryGuard;->access$overSlope(Lcom/dsh/mobile/MemoryGuard;JJ)Z

    .line 89
    .line 90
    .line 91
    move-result v0

    .line 92
    if-nez v0, :cond_2

    .line 93
    .line 94
    move v0, v9

    .line 95
    goto :goto_0

    .line 96
    :cond_2
    const/4 v0, 0x1

    .line 97
    :goto_0
    iget-object v1, p0, Lcom/dsh/mobile/MemoryGuard$tick$1;->this$0:Lcom/dsh/mobile/MemoryGuard;

    .line 98
    .line 99
    invoke-static {v1}, Lcom/dsh/mobile/MemoryGuard;->access$getHits$p(Lcom/dsh/mobile/MemoryGuard;)Lpa;

    .line 100
    .line 101
    .line 102
    move-result-object v1

    .line 103
    invoke-static {v0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 104
    .line 105
    .line 106
    move-result-object v0

    .line 107
    invoke-virtual {v1, v0}, Lpa;->addLast(Ljava/lang/Object;)V

    .line 108
    .line 109
    .line 110
    :goto_1
    iget-object v0, p0, Lcom/dsh/mobile/MemoryGuard$tick$1;->this$0:Lcom/dsh/mobile/MemoryGuard;

    .line 111
    .line 112
    invoke-static {v0}, Lcom/dsh/mobile/MemoryGuard;->access$getHits$p(Lcom/dsh/mobile/MemoryGuard;)Lpa;

    .line 113
    .line 114
    .line 115
    move-result-object v0

    .line 116
    invoke-virtual {v0}, Lpa;->b()I

    .line 117
    .line 118
    .line 119
    move-result v0

    .line 120
    iget-object v1, p0, Lcom/dsh/mobile/MemoryGuard$tick$1;->this$0:Lcom/dsh/mobile/MemoryGuard;

    .line 121
    .line 122
    const/4 v8, 0x5

    .line 123
    if-le v0, v8, :cond_3

    .line 124
    .line 125
    invoke-static {v1}, Lcom/dsh/mobile/MemoryGuard;->access$getHits$p(Lcom/dsh/mobile/MemoryGuard;)Lpa;

    .line 126
    .line 127
    .line 128
    move-result-object v0

    .line 129
    invoke-virtual {v0}, Lpa;->removeFirst()Ljava/lang/Object;

    .line 130
    .line 131
    .line 132
    goto :goto_1

    .line 133
    :cond_3
    invoke-static {v1}, Lcom/dsh/mobile/MemoryGuard;->access$getHits$p(Lcom/dsh/mobile/MemoryGuard;)Lpa;

    .line 134
    .line 135
    .line 136
    move-result-object v0

    .line 137
    if-eqz v0, :cond_4

    .line 138
    .line 139
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 140
    .line 141
    .line 142
    move-result v1

    .line 143
    if-nez v1, :cond_6

    .line 144
    .line 145
    :cond_4
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 146
    .line 147
    .line 148
    move-result-object v0

    .line 149
    :cond_5
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 150
    .line 151
    .line 152
    move-result v1

    .line 153
    if-eqz v1, :cond_6

    .line 154
    .line 155
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 156
    .line 157
    .line 158
    move-result-object v1

    .line 159
    check-cast v1, Ljava/lang/Boolean;

    .line 160
    .line 161
    invoke-virtual {v1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 162
    .line 163
    .line 164
    move-result v1

    .line 165
    if-eqz v1, :cond_5

    .line 166
    .line 167
    add-int/lit8 v9, v9, 0x1

    .line 168
    .line 169
    if-gez v9, :cond_5

    .line 170
    .line 171
    invoke-static {}, Lq20;->k()V

    .line 172
    .line 173
    .line 174
    const/4 p0, 0x0

    .line 175
    throw p0

    .line 176
    :cond_6
    iget-object v0, p0, Lcom/dsh/mobile/MemoryGuard$tick$1;->this$0:Lcom/dsh/mobile/MemoryGuard;

    .line 177
    .line 178
    const/4 v1, 0x3

    .line 179
    if-lt v9, v1, :cond_7

    .line 180
    .line 181
    invoke-static {v0, v2, v3, v4, v5}, Lcom/dsh/mobile/MemoryGuard;->access$trip(Lcom/dsh/mobile/MemoryGuard;JJ)V

    .line 182
    .line 183
    .line 184
    return-void

    .line 185
    :cond_7
    invoke-static {v0}, Lcom/dsh/mobile/MemoryGuard;->access$getHandler$p(Lcom/dsh/mobile/MemoryGuard;)Landroid/os/Handler;

    .line 186
    .line 187
    .line 188
    move-result-object v0

    .line 189
    invoke-virtual {v0, p0, v6, v7}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 190
    .line 191
    .line 192
    return-void
.end method
