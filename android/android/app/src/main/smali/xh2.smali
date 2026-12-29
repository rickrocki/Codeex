.class public final Lxh2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Le73;


# instance fields
.field public final a:Landroid/app/Application;

.field public final b:Ld73;

.field public final c:Landroid/os/Bundle;

.field public final d:Lyk1;

.field public final e:Luh2;


# direct methods
.method public constructor <init>(Landroid/app/Application;Lwh2;Landroid/os/Bundle;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    invoke-interface {p2}, Lwh2;->getSavedStateRegistry()Luh2;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    iput-object v0, p0, Lxh2;->e:Luh2;

    .line 9
    .line 10
    invoke-interface {p2}, Ljl1;->getLifecycle()Lyk1;

    .line 11
    .line 12
    .line 13
    move-result-object p2

    .line 14
    iput-object p2, p0, Lxh2;->d:Lyk1;

    .line 15
    .line 16
    iput-object p3, p0, Lxh2;->c:Landroid/os/Bundle;

    .line 17
    .line 18
    iput-object p1, p0, Lxh2;->a:Landroid/app/Application;

    .line 19
    .line 20
    if-eqz p1, :cond_0

    .line 21
    .line 22
    sget-object p2, Ld73;->d:Ld73;

    .line 23
    .line 24
    if-nez p2, :cond_1

    .line 25
    .line 26
    new-instance p2, Ld73;

    .line 27
    .line 28
    invoke-direct {p2, p1}, Ld73;-><init>(Landroid/app/Application;)V

    .line 29
    .line 30
    .line 31
    sput-object p2, Ld73;->d:Ld73;

    .line 32
    .line 33
    goto :goto_0

    .line 34
    :cond_0
    new-instance p2, Ld73;

    .line 35
    .line 36
    const/4 p1, 0x0

    .line 37
    invoke-direct {p2, p1}, Ld73;-><init>(Landroid/app/Application;)V

    .line 38
    .line 39
    .line 40
    :cond_1
    :goto_0
    iput-object p2, p0, Lxh2;->b:Ld73;

    .line 41
    .line 42
    return-void
.end method


# virtual methods
.method public final a(Ljava/lang/Class;)Lb73;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Class;->getCanonicalName()Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p0, p1, v0}, Lxh2;->c(Ljava/lang/Class;Ljava/lang/String;)Lb73;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0

    .line 12
    :cond_0
    const-string p0, "Local and anonymous classes can not be ViewModels"

    .line 13
    .line 14
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    const/4 p0, 0x0

    .line 18
    return-object p0
.end method

.method public final b(Ljava/lang/Class;Lzt1;)Lb73;
    .locals 4

    .line 1
    sget-object v0, Ljb0;->e0:Ljb0;

    .line 2
    .line 3
    iget-object v1, p2, La80;->a:Ljava/util/LinkedHashMap;

    .line 4
    .line 5
    invoke-virtual {v1, v0}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    check-cast v0, Ljava/lang/String;

    .line 10
    .line 11
    const/4 v2, 0x0

    .line 12
    if-eqz v0, :cond_5

    .line 13
    .line 14
    sget-object v3, Lki3;->a:Ljb0;

    .line 15
    .line 16
    invoke-virtual {v1, v3}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object v3

    .line 20
    if-eqz v3, :cond_3

    .line 21
    .line 22
    sget-object v3, Lki3;->b:Lew1;

    .line 23
    .line 24
    invoke-virtual {v1, v3}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v3

    .line 28
    if-eqz v3, :cond_3

    .line 29
    .line 30
    sget-object v0, La24;->c0:La24;

    .line 31
    .line 32
    invoke-virtual {v1, v0}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    move-result-object v0

    .line 36
    check-cast v0, Landroid/app/Application;

    .line 37
    .line 38
    const-class v1, Ln6;

    .line 39
    .line 40
    invoke-virtual {v1, p1}, Ljava/lang/Class;->isAssignableFrom(Ljava/lang/Class;)Z

    .line 41
    .line 42
    .line 43
    move-result v1

    .line 44
    if-eqz v1, :cond_0

    .line 45
    .line 46
    if-eqz v0, :cond_0

    .line 47
    .line 48
    sget-object v2, Lyh2;->a:Ljava/util/List;

    .line 49
    .line 50
    invoke-static {p1, v2}, Lyh2;->a(Ljava/lang/Class;Ljava/util/List;)Ljava/lang/reflect/Constructor;

    .line 51
    .line 52
    .line 53
    move-result-object v2

    .line 54
    goto :goto_0

    .line 55
    :cond_0
    sget-object v2, Lyh2;->b:Ljava/util/List;

    .line 56
    .line 57
    invoke-static {p1, v2}, Lyh2;->a(Ljava/lang/Class;Ljava/util/List;)Ljava/lang/reflect/Constructor;

    .line 58
    .line 59
    .line 60
    move-result-object v2

    .line 61
    :goto_0
    if-nez v2, :cond_1

    .line 62
    .line 63
    iget-object p0, p0, Lxh2;->b:Ld73;

    .line 64
    .line 65
    invoke-virtual {p0, p1, p2}, Ld73;->b(Ljava/lang/Class;Lzt1;)Lb73;

    .line 66
    .line 67
    .line 68
    move-result-object p0

    .line 69
    return-object p0

    .line 70
    :cond_1
    if-eqz v1, :cond_2

    .line 71
    .line 72
    if-eqz v0, :cond_2

    .line 73
    .line 74
    invoke-static {p2}, Lki3;->a(Lzt1;)Lph2;

    .line 75
    .line 76
    .line 77
    move-result-object p0

    .line 78
    filled-new-array {v0, p0}, [Ljava/lang/Object;

    .line 79
    .line 80
    .line 81
    move-result-object p0

    .line 82
    invoke-static {p1, v2, p0}, Lyh2;->b(Ljava/lang/Class;Ljava/lang/reflect/Constructor;[Ljava/lang/Object;)Lb73;

    .line 83
    .line 84
    .line 85
    move-result-object p0

    .line 86
    return-object p0

    .line 87
    :cond_2
    invoke-static {p2}, Lki3;->a(Lzt1;)Lph2;

    .line 88
    .line 89
    .line 90
    move-result-object p0

    .line 91
    filled-new-array {p0}, [Ljava/lang/Object;

    .line 92
    .line 93
    .line 94
    move-result-object p0

    .line 95
    invoke-static {p1, v2, p0}, Lyh2;->b(Ljava/lang/Class;Ljava/lang/reflect/Constructor;[Ljava/lang/Object;)Lb73;

    .line 96
    .line 97
    .line 98
    move-result-object p0

    .line 99
    return-object p0

    .line 100
    :cond_3
    iget-object p2, p0, Lxh2;->d:Lyk1;

    .line 101
    .line 102
    if-eqz p2, :cond_4

    .line 103
    .line 104
    invoke-virtual {p0, p1, v0}, Lxh2;->c(Ljava/lang/Class;Ljava/lang/String;)Lb73;

    .line 105
    .line 106
    .line 107
    move-result-object p0

    .line 108
    return-object p0

    .line 109
    :cond_4
    const-string p0, "SAVED_STATE_REGISTRY_OWNER_KEY andVIEW_MODEL_STORE_OWNER_KEY must be provided in the creation extras tosuccessfully create a ViewModel."

    .line 110
    .line 111
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 112
    .line 113
    .line 114
    return-object v2

    .line 115
    :cond_5
    const-string p0, "VIEW_MODEL_KEY must always be provided by ViewModelProvider"

    .line 116
    .line 117
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 118
    .line 119
    .line 120
    return-object v2
.end method

.method public final c(Ljava/lang/Class;Ljava/lang/String;)Lb73;
    .locals 7

    .line 1
    iget-object v0, p0, Lxh2;->d:Lyk1;

    .line 2
    .line 3
    if-eqz v0, :cond_9

    .line 4
    .line 5
    const-class v1, Ln6;

    .line 6
    .line 7
    invoke-virtual {v1, p1}, Ljava/lang/Class;->isAssignableFrom(Ljava/lang/Class;)Z

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    if-eqz v1, :cond_0

    .line 12
    .line 13
    iget-object v2, p0, Lxh2;->a:Landroid/app/Application;

    .line 14
    .line 15
    if-eqz v2, :cond_0

    .line 16
    .line 17
    sget-object v2, Lyh2;->a:Ljava/util/List;

    .line 18
    .line 19
    invoke-static {p1, v2}, Lyh2;->a(Ljava/lang/Class;Ljava/util/List;)Ljava/lang/reflect/Constructor;

    .line 20
    .line 21
    .line 22
    move-result-object v2

    .line 23
    goto :goto_0

    .line 24
    :cond_0
    sget-object v2, Lyh2;->b:Ljava/util/List;

    .line 25
    .line 26
    invoke-static {p1, v2}, Lyh2;->a(Ljava/lang/Class;Ljava/util/List;)Ljava/lang/reflect/Constructor;

    .line 27
    .line 28
    .line 29
    move-result-object v2

    .line 30
    :goto_0
    if-nez v2, :cond_3

    .line 31
    .line 32
    iget-object p2, p0, Lxh2;->a:Landroid/app/Application;

    .line 33
    .line 34
    if-eqz p2, :cond_1

    .line 35
    .line 36
    iget-object p0, p0, Lxh2;->b:Ld73;

    .line 37
    .line 38
    invoke-virtual {p0, p1}, Ld73;->a(Ljava/lang/Class;)Lb73;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    return-object p0

    .line 43
    :cond_1
    sget-object p0, Lsw0;->b:Lsw0;

    .line 44
    .line 45
    if-nez p0, :cond_2

    .line 46
    .line 47
    new-instance p0, Lsw0;

    .line 48
    .line 49
    const/4 p2, 0x2

    .line 50
    invoke-direct {p0, p2}, Lsw0;-><init>(B)V

    .line 51
    .line 52
    .line 53
    sput-object p0, Lsw0;->b:Lsw0;

    .line 54
    .line 55
    :cond_2
    invoke-virtual {p0, p1}, Lsw0;->a(Ljava/lang/Class;)Lb73;

    .line 56
    .line 57
    .line 58
    move-result-object p0

    .line 59
    return-object p0

    .line 60
    :cond_3
    iget-object v3, p0, Lxh2;->e:Luh2;

    .line 61
    .line 62
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 63
    .line 64
    .line 65
    iget-object v4, p0, Lxh2;->c:Landroid/os/Bundle;

    .line 66
    .line 67
    invoke-virtual {v3, p2}, Luh2;->a(Ljava/lang/String;)Landroid/os/Bundle;

    .line 68
    .line 69
    .line 70
    move-result-object v5

    .line 71
    sget-object v6, Lph2;->f:[Ljava/lang/Class;

    .line 72
    .line 73
    invoke-static {v5, v4}, Lix3;->a(Landroid/os/Bundle;Landroid/os/Bundle;)Lph2;

    .line 74
    .line 75
    .line 76
    move-result-object v4

    .line 77
    new-instance v5, Landroidx/lifecycle/SavedStateHandleController;

    .line 78
    .line 79
    invoke-direct {v5, p2, v4}, Landroidx/lifecycle/SavedStateHandleController;-><init>(Ljava/lang/String;Lph2;)V

    .line 80
    .line 81
    .line 82
    invoke-virtual {v5, v0, v3}, Landroidx/lifecycle/SavedStateHandleController;->a(Lyk1;Luh2;)V

    .line 83
    .line 84
    .line 85
    move-object p2, v0

    .line 86
    check-cast p2, Landroidx/lifecycle/a;

    .line 87
    .line 88
    iget-object p2, p2, Landroidx/lifecycle/a;->b:Lxk1;

    .line 89
    .line 90
    sget-object v6, Lxk1;->X:Lxk1;

    .line 91
    .line 92
    if-eq p2, v6, :cond_4

    .line 93
    .line 94
    sget-object v6, Lxk1;->Z:Lxk1;

    .line 95
    .line 96
    invoke-virtual {p2, v6}, Ljava/lang/Enum;->compareTo(Ljava/lang/Enum;)I

    .line 97
    .line 98
    .line 99
    move-result p2

    .line 100
    if-gez p2, :cond_4

    .line 101
    .line 102
    new-instance p2, Landroidx/lifecycle/LegacySavedStateHandleController$tryToAddRecreator$1;

    .line 103
    .line 104
    invoke-direct {p2, v0, v3}, Landroidx/lifecycle/LegacySavedStateHandleController$tryToAddRecreator$1;-><init>(Lyk1;Luh2;)V

    .line 105
    .line 106
    .line 107
    invoke-virtual {v0, p2}, Lyk1;->a(Lil1;)V

    .line 108
    .line 109
    .line 110
    goto :goto_1

    .line 111
    :cond_4
    invoke-virtual {v3}, Luh2;->d()V

    .line 112
    .line 113
    .line 114
    :goto_1
    if-eqz v1, :cond_5

    .line 115
    .line 116
    iget-object p0, p0, Lxh2;->a:Landroid/app/Application;

    .line 117
    .line 118
    if-eqz p0, :cond_5

    .line 119
    .line 120
    filled-new-array {p0, v4}, [Ljava/lang/Object;

    .line 121
    .line 122
    .line 123
    move-result-object p0

    .line 124
    invoke-static {p1, v2, p0}, Lyh2;->b(Ljava/lang/Class;Ljava/lang/reflect/Constructor;[Ljava/lang/Object;)Lb73;

    .line 125
    .line 126
    .line 127
    move-result-object p0

    .line 128
    goto :goto_2

    .line 129
    :cond_5
    filled-new-array {v4}, [Ljava/lang/Object;

    .line 130
    .line 131
    .line 132
    move-result-object p0

    .line 133
    invoke-static {p1, v2, p0}, Lyh2;->b(Ljava/lang/Class;Ljava/lang/reflect/Constructor;[Ljava/lang/Object;)Lb73;

    .line 134
    .line 135
    .line 136
    move-result-object p0

    .line 137
    :goto_2
    const-string p1, "androidx.lifecycle.savedstate.vm.tag"

    .line 138
    .line 139
    iget-object p2, p0, Lb73;->a:Ljava/util/HashMap;

    .line 140
    .line 141
    monitor-enter p2

    .line 142
    :try_start_0
    iget-object v0, p0, Lb73;->a:Ljava/util/HashMap;

    .line 143
    .line 144
    invoke-virtual {v0, p1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 145
    .line 146
    .line 147
    move-result-object v0

    .line 148
    if-nez v0, :cond_6

    .line 149
    .line 150
    iget-object v1, p0, Lb73;->a:Ljava/util/HashMap;

    .line 151
    .line 152
    invoke-virtual {v1, p1, v5}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 153
    .line 154
    .line 155
    :cond_6
    monitor-exit p2
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 156
    if-eqz v0, :cond_7

    .line 157
    .line 158
    move-object v5, v0

    .line 159
    :cond_7
    iget-boolean p1, p0, Lb73;->c:Z

    .line 160
    .line 161
    if-eqz p1, :cond_8

    .line 162
    .line 163
    invoke-static {v5}, Lb73;->a(Ljava/lang/Object;)V

    .line 164
    .line 165
    .line 166
    :cond_8
    return-object p0

    .line 167
    :goto_3
    :try_start_1
    monitor-exit p2
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 168
    throw p0

    .line 169
    :catchall_0
    move-exception p0

    .line 170
    goto :goto_3

    .line 171
    :cond_9
    const-string p0, "SavedStateViewModelFactory constructed with empty constructor supports only calls to create(modelClass: Class<T>, extras: CreationExtras)."

    .line 172
    .line 173
    invoke-static {p0}, Lyt2;->e(Ljava/lang/String;)V

    .line 174
    .line 175
    .line 176
    const/4 p0, 0x0

    .line 177
    return-object p0
.end method
