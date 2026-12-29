.class public abstract Lfz3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static a:Lpe;


# direct methods
.method public static a(Landroid/content/Context;)Luu0;
    .locals 13

    .line 1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v1, 0x1c

    .line 4
    .line 5
    if-lt v0, v1, :cond_0

    .line 6
    .line 7
    new-instance v0, Lqb0;

    .line 8
    .line 9
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 10
    .line 11
    .line 12
    goto :goto_0

    .line 13
    :cond_0
    new-instance v0, La24;

    .line 14
    .line 15
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 16
    .line 17
    .line 18
    :goto_0
    invoke-virtual {p0}, Landroid/content/Context;->getPackageManager()Landroid/content/pm/PackageManager;

    .line 19
    .line 20
    .line 21
    move-result-object v1

    .line 22
    const-string v2, "Package manager required to locate emoji font provider"

    .line 23
    .line 24
    invoke-static {v1, v2}, Lsv3;->d(Ljava/lang/Object;Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    new-instance v2, Landroid/content/Intent;

    .line 28
    .line 29
    const-string v3, "androidx.content.action.LOAD_EMOJI_FONT"

    .line 30
    .line 31
    invoke-direct {v2, v3}, Landroid/content/Intent;-><init>(Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    const/4 v3, 0x0

    .line 35
    invoke-virtual {v1, v2, v3}, Landroid/content/pm/PackageManager;->queryIntentContentProviders(Landroid/content/Intent;I)Ljava/util/List;

    .line 36
    .line 37
    .line 38
    move-result-object v2

    .line 39
    invoke-interface {v2}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 40
    .line 41
    .line 42
    move-result-object v2

    .line 43
    :cond_1
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 44
    .line 45
    .line 46
    move-result v4

    .line 47
    const/4 v5, 0x0

    .line 48
    if-eqz v4, :cond_2

    .line 49
    .line 50
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 51
    .line 52
    .line 53
    move-result-object v4

    .line 54
    check-cast v4, Landroid/content/pm/ResolveInfo;

    .line 55
    .line 56
    iget-object v4, v4, Landroid/content/pm/ResolveInfo;->providerInfo:Landroid/content/pm/ProviderInfo;

    .line 57
    .line 58
    if-eqz v4, :cond_1

    .line 59
    .line 60
    iget-object v6, v4, Landroid/content/pm/ProviderInfo;->applicationInfo:Landroid/content/pm/ApplicationInfo;

    .line 61
    .line 62
    if-eqz v6, :cond_1

    .line 63
    .line 64
    iget v6, v6, Landroid/content/pm/ApplicationInfo;->flags:I

    .line 65
    .line 66
    const/4 v7, 0x1

    .line 67
    and-int/2addr v6, v7

    .line 68
    if-ne v6, v7, :cond_1

    .line 69
    .line 70
    goto :goto_1

    .line 71
    :cond_2
    move-object v4, v5

    .line 72
    :goto_1
    if-nez v4, :cond_3

    .line 73
    .line 74
    :goto_2
    move-object v6, v5

    .line 75
    goto :goto_4

    .line 76
    :cond_3
    :try_start_0
    iget-object v7, v4, Landroid/content/pm/ProviderInfo;->authority:Ljava/lang/String;

    .line 77
    .line 78
    iget-object v8, v4, Landroid/content/pm/ProviderInfo;->packageName:Ljava/lang/String;

    .line 79
    .line 80
    invoke-virtual {v0, v1, v8}, La24;->i(Landroid/content/pm/PackageManager;Ljava/lang/String;)[Landroid/content/pm/Signature;

    .line 81
    .line 82
    .line 83
    move-result-object v0

    .line 84
    new-instance v1, Ljava/util/ArrayList;

    .line 85
    .line 86
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 87
    .line 88
    .line 89
    array-length v2, v0

    .line 90
    :goto_3
    if-ge v3, v2, :cond_4

    .line 91
    .line 92
    aget-object v4, v0, v3

    .line 93
    .line 94
    invoke-virtual {v4}, Landroid/content/pm/Signature;->toByteArray()[B

    .line 95
    .line 96
    .line 97
    move-result-object v4

    .line 98
    invoke-virtual {v1, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 99
    .line 100
    .line 101
    add-int/lit8 v3, v3, 0x1

    .line 102
    .line 103
    goto :goto_3

    .line 104
    :cond_4
    invoke-static {v1}, Ljava/util/Collections;->singletonList(Ljava/lang/Object;)Ljava/util/List;

    .line 105
    .line 106
    .line 107
    move-result-object v10

    .line 108
    new-instance v6, Lsu0;

    .line 109
    .line 110
    const-string v9, "emojicompat-emoji-font"

    .line 111
    .line 112
    const/4 v11, 0x0

    .line 113
    const/4 v12, 0x0

    .line 114
    invoke-direct/range {v6 .. v12}, Lsu0;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/List;Ljava/lang/String;Ljava/lang/String;)V
    :try_end_0
    .catch Landroid/content/pm/PackageManager$NameNotFoundException; {:try_start_0 .. :try_end_0} :catch_0

    .line 115
    .line 116
    .line 117
    goto :goto_4

    .line 118
    :catch_0
    move-exception v0

    .line 119
    const-string v1, "emoji2.text.DefaultEmojiConfig"

    .line 120
    .line 121
    invoke-static {v1, v0}, Landroid/util/Log;->wtf(Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 122
    .line 123
    .line 124
    goto :goto_2

    .line 125
    :goto_4
    if-eqz v6, :cond_5

    .line 126
    .line 127
    new-instance v5, Luu0;

    .line 128
    .line 129
    new-instance v0, Ltu0;

    .line 130
    .line 131
    invoke-direct {v0, p0, v6}, Ltu0;-><init>(Landroid/content/Context;Lsu0;)V

    .line 132
    .line 133
    .line 134
    invoke-direct {v5, v0}, Luu0;-><init>(Lbk0;)V

    .line 135
    .line 136
    .line 137
    :cond_5
    return-object v5
.end method

.method public static final b(Ldt;Lmk2;ZLeo2;)Ltm;
    .locals 12

    .line 1
    sget-object v0, Lfz3;->a:Lpe;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_3

    .line 5
    .line 6
    invoke-interface {p0}, Ldt;->r()Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object v2

    .line 10
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    iget-object v3, v0, Lpe;->W:Ljava/lang/Object;

    .line 14
    .line 15
    check-cast v3, Lwu;

    .line 16
    .line 17
    invoke-virtual {v3, v2}, Lwu;->b(Ljava/lang/String;)Lgt;

    .line 18
    .line 19
    .line 20
    move-result-object v5

    .line 21
    new-instance v7, Lu3;

    .line 22
    .line 23
    invoke-interface {v5}, Lgt;->s()Ldt;

    .line 24
    .line 25
    .line 26
    move-result-object v2

    .line 27
    sget-object v3, Lir;->a:Lhr;

    .line 28
    .line 29
    invoke-direct {v7, v2, v1, v3}, Lu3;-><init>(Ldt;Ljava/lang/String;Lhr;)V

    .line 30
    .line 31
    .line 32
    new-instance v4, Llw;

    .line 33
    .line 34
    iget-object v1, v0, Lpe;->X:Ljava/lang/Object;

    .line 35
    .line 36
    move-object v9, v1

    .line 37
    check-cast v9, Lvr;

    .line 38
    .line 39
    iget-object v1, v0, Lpe;->Z:Ljava/lang/Object;

    .line 40
    .line 41
    move-object v10, v1

    .line 42
    check-cast v10, Ltk2;

    .line 43
    .line 44
    iget-object v0, v0, Lpe;->Y:Ljava/lang/Object;

    .line 45
    .line 46
    move-object v11, v0

    .line 47
    check-cast v11, Lmw;

    .line 48
    .line 49
    const/4 v6, 0x0

    .line 50
    const/4 v8, 0x0

    .line 51
    invoke-direct/range {v4 .. v11}, Llw;-><init>(Lgt;Lgt;Lu3;Lu3;Lvr;Ltk2;Lmw;)V

    .line 52
    .line 53
    .line 54
    iget-object v2, v4, Llw;->h0:Ljava/lang/Object;

    .line 55
    .line 56
    monitor-enter v2

    .line 57
    :try_start_0
    monitor-exit v2
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_5

    .line 58
    iget-object v0, p1, Lmk2;->a:Ljava/util/List;

    .line 59
    .line 60
    iget-object v1, v4, Llw;->h0:Ljava/lang/Object;

    .line 61
    .line 62
    monitor-enter v1

    .line 63
    :try_start_1
    iput-object v0, v4, Llw;->d0:Ljava/util/List;

    .line 64
    .line 65
    monitor-exit v1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_4

    .line 66
    iget v0, p1, Lmk2;->g:I

    .line 67
    .line 68
    iget-object v2, v4, Llw;->h0:Ljava/lang/Object;

    .line 69
    .line 70
    monitor-enter v2

    .line 71
    :try_start_2
    iput v0, v4, Llw;->e0:I

    .line 72
    .line 73
    monitor-exit v2
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_3

    .line 74
    iget-object v0, p1, Lmk2;->b:Landroid/util/Range;

    .line 75
    .line 76
    iget-object v1, v4, Llw;->h0:Ljava/lang/Object;

    .line 77
    .line 78
    monitor-enter v1

    .line 79
    :try_start_3
    iput-object v0, v4, Llw;->f0:Landroid/util/Range;

    .line 80
    .line 81
    monitor-exit v1
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 82
    iget-object v0, p1, Lmk2;->j:Ljava/util/List;

    .line 83
    .line 84
    if-nez p3, :cond_0

    .line 85
    .line 86
    invoke-static {p0, p1}, Lgw1;->j(Ldt;Lmk2;)Leo2;

    .line 87
    .line 88
    .line 89
    move-result-object p3

    .line 90
    :cond_0
    const-string p0, "CameraUseCaseAdapter"

    .line 91
    .line 92
    new-instance p1, Ljava/lang/StringBuilder;

    .line 93
    .line 94
    const-string v1, "simulateAddUseCases: appUseCasesToAdd = "

    .line 95
    .line 96
    invoke-direct {p1, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 97
    .line 98
    .line 99
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 100
    .line 101
    .line 102
    const-string v1, ", featureGroup = "

    .line 103
    .line 104
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 105
    .line 106
    .line 107
    invoke-virtual {p1, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 108
    .line 109
    .line 110
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 111
    .line 112
    .line 113
    move-result-object p1

    .line 114
    invoke-static {p0, p1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 115
    .line 116
    .line 117
    iget-object p0, v4, Llw;->h0:Ljava/lang/Object;

    .line 118
    .line 119
    monitor-enter p0

    .line 120
    :try_start_4
    iget-object p1, v4, Llw;->W:Lv3;

    .line 121
    .line 122
    iget-object v1, v4, Llw;->g0:Lhr;

    .line 123
    .line 124
    invoke-virtual {p1, v1}, Lv3;->f(Lhr;)V

    .line 125
    .line 126
    .line 127
    iget-object p1, v4, Llw;->X:Lv3;

    .line 128
    .line 129
    if-eqz p1, :cond_1

    .line 130
    .line 131
    invoke-virtual {p1, v1}, Lv3;->f(Lhr;)V

    .line 132
    .line 133
    .line 134
    :cond_1
    new-instance p1, Ljava/util/LinkedHashSet;

    .line 135
    .line 136
    iget-object v1, v4, Llw;->a0:Ljava/util/ArrayList;

    .line 137
    .line 138
    invoke-direct {p1, v1}, Ljava/util/LinkedHashSet;-><init>(Ljava/util/Collection;)V

    .line 139
    .line 140
    .line 141
    invoke-interface {p1, v0}, Ljava/util/Set;->addAll(Ljava/util/Collection;)Z

    .line 142
    .line 143
    .line 144
    invoke-static {p1, p3}, Llw;->k(Ljava/util/LinkedHashSet;Leo2;)Ljava/util/HashMap;

    .line 145
    .line 146
    .line 147
    move-result-object p3
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 148
    :try_start_5
    iget-object v0, v4, Llw;->X:Lv3;

    .line 149
    .line 150
    if-eqz v0, :cond_2

    .line 151
    .line 152
    const/4 v0, 0x1

    .line 153
    goto :goto_0

    .line 154
    :cond_2
    const/4 v0, 0x0

    .line 155
    :goto_0
    invoke-virtual {v4, p1, v0, p2}, Llw;->u(Ljava/util/LinkedHashSet;ZZ)Ltm;

    .line 156
    .line 157
    .line 158
    move-result-object p1
    :try_end_5
    .catch Ljava/lang/IllegalArgumentException; {:try_start_5 .. :try_end_5} :catch_0
    .catchall {:try_start_5 .. :try_end_5} :catchall_0

    .line 159
    :try_start_6
    invoke-static {p3}, Llw;->D(Ljava/util/HashMap;)V

    .line 160
    .line 161
    .line 162
    monitor-exit p0
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_1

    .line 163
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 164
    .line 165
    .line 166
    return-object p1

    .line 167
    :catch_0
    move-exception v0

    .line 168
    move-object p1, v0

    .line 169
    :try_start_7
    new-instance p2, Lfw;

    .line 170
    .line 171
    invoke-direct {p2, p1}, Ljava/lang/Exception;-><init>(Ljava/lang/Throwable;)V

    .line 172
    .line 173
    .line 174
    throw p2
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_0

    .line 175
    :catchall_0
    move-exception v0

    .line 176
    move-object p1, v0

    .line 177
    :try_start_8
    invoke-static {p3}, Llw;->D(Ljava/util/HashMap;)V

    .line 178
    .line 179
    .line 180
    throw p1

    .line 181
    :goto_1
    monitor-exit p0
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_1

    .line 182
    throw p1

    .line 183
    :catchall_1
    move-exception v0

    .line 184
    move-object p1, v0

    .line 185
    goto :goto_1

    .line 186
    :goto_2
    :try_start_9
    monitor-exit v1
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_2

    .line 187
    throw p0

    .line 188
    :catchall_2
    move-exception v0

    .line 189
    move-object p0, v0

    .line 190
    goto :goto_2

    .line 191
    :goto_3
    :try_start_a
    monitor-exit v2
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_3

    .line 192
    throw p0

    .line 193
    :catchall_3
    move-exception v0

    .line 194
    move-object p0, v0

    .line 195
    goto :goto_3

    .line 196
    :goto_4
    :try_start_b
    monitor-exit v1
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_4

    .line 197
    throw p0

    .line 198
    :catchall_4
    move-exception v0

    .line 199
    move-object p0, v0

    .line 200
    goto :goto_4

    .line 201
    :goto_5
    :try_start_c
    monitor-exit v2
    :try_end_c
    .catchall {:try_start_c .. :try_end_c} :catchall_5

    .line 202
    throw p0

    .line 203
    :catchall_5
    move-exception v0

    .line 204
    move-object p0, v0

    .line 205
    goto :goto_5

    .line 206
    :cond_3
    const-string p0, "mCameraUseCaseAdapterProvider must be initialized first!"

    .line 207
    .line 208
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 209
    .line 210
    .line 211
    return-object v1
.end method
