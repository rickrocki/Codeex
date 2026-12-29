.class public final synthetic La3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Landroid/app/Activity;


# direct methods
.method public synthetic constructor <init>(Landroid/app/Activity;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, La3;->W:B

    .line 2
    .line 3
    iput-object p1, p0, La3;->X:Landroid/app/Activity;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-byte v1, v0, La3;->W:B

    .line 4
    .line 5
    iget-object v2, v0, La3;->X:Landroid/app/Activity;

    .line 6
    .line 7
    packed-switch v1, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    invoke-static {v2}, Lcom/dsh/mobile/OrientationModule;->a(Landroid/app/Activity;)V

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :pswitch_0
    invoke-static {v2}, Lcom/dsh/mobile/OrientationModule;->b(Landroid/app/Activity;)V

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    :pswitch_1
    invoke-static {v2}, Lcom/dsh/mobile/KeepScreenOnModule;->a(Landroid/app/Activity;)V

    .line 19
    .line 20
    .line 21
    return-void

    .line 22
    :pswitch_2
    invoke-static {v2}, Lcom/dsh/mobile/KeepScreenOnModule;->b(Landroid/app/Activity;)V

    .line 23
    .line 24
    .line 25
    return-void

    .line 26
    :pswitch_3
    invoke-virtual {v2}, Landroid/app/Activity;->isFinishing()Z

    .line 27
    .line 28
    .line 29
    move-result v0

    .line 30
    if-nez v0, :cond_7

    .line 31
    .line 32
    sget-object v1, Ld3;->g:Landroid/os/Handler;

    .line 33
    .line 34
    sget-object v0, Ld3;->f:Ljava/lang/reflect/Method;

    .line 35
    .line 36
    sget v3, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 37
    .line 38
    const/16 v4, 0x1c

    .line 39
    .line 40
    if-lt v3, v4, :cond_0

    .line 41
    .line 42
    invoke-virtual {v2}, Landroid/app/Activity;->recreate()V

    .line 43
    .line 44
    .line 45
    goto/16 :goto_3

    .line 46
    .line 47
    :cond_0
    const/16 v4, 0x1b

    .line 48
    .line 49
    const/16 v5, 0x1a

    .line 50
    .line 51
    if-eq v3, v5, :cond_1

    .line 52
    .line 53
    if-ne v3, v4, :cond_2

    .line 54
    .line 55
    :cond_1
    if-eqz v0, :cond_6

    .line 56
    .line 57
    :cond_2
    sget-object v6, Ld3;->e:Ljava/lang/reflect/Method;

    .line 58
    .line 59
    if-nez v6, :cond_3

    .line 60
    .line 61
    sget-object v6, Ld3;->d:Ljava/lang/reflect/Method;

    .line 62
    .line 63
    if-eqz v6, :cond_6

    .line 64
    .line 65
    :cond_3
    :try_start_0
    sget-object v6, Ld3;->c:Ljava/lang/reflect/Field;

    .line 66
    .line 67
    invoke-virtual {v6, v2}, Ljava/lang/reflect/Field;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 68
    .line 69
    .line 70
    move-result-object v7

    .line 71
    if-eqz v7, :cond_6

    .line 72
    .line 73
    sget-object v6, Ld3;->b:Ljava/lang/reflect/Field;

    .line 74
    .line 75
    invoke-virtual {v6, v2}, Ljava/lang/reflect/Field;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 76
    .line 77
    .line 78
    move-result-object v6

    .line 79
    if-eqz v6, :cond_6

    .line 80
    .line 81
    invoke-virtual {v2}, Landroid/app/Activity;->getApplication()Landroid/app/Application;

    .line 82
    .line 83
    .line 84
    move-result-object v8

    .line 85
    new-instance v9, Lc3;

    .line 86
    .line 87
    invoke-direct {v9, v2}, Lc3;-><init>(Landroid/app/Activity;)V

    .line 88
    .line 89
    .line 90
    invoke-virtual {v8, v9}, Landroid/app/Application;->registerActivityLifecycleCallbacks(Landroid/app/Application$ActivityLifecycleCallbacks;)V

    .line 91
    .line 92
    .line 93
    new-instance v10, Lyz0;

    .line 94
    .line 95
    const/4 v11, 0x3

    .line 96
    invoke-direct {v10, v9, v7, v11}, Lyz0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 97
    .line 98
    .line 99
    invoke-virtual {v1, v10}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_2

    .line 100
    .line 101
    .line 102
    const/4 v10, 0x0

    .line 103
    if-eq v3, v5, :cond_4

    .line 104
    .line 105
    if-eq v3, v4, :cond_4

    .line 106
    .line 107
    move v3, v10

    .line 108
    goto :goto_0

    .line 109
    :cond_4
    const/4 v3, 0x1

    .line 110
    :goto_0
    const/4 v4, 0x4

    .line 111
    if-eqz v3, :cond_5

    .line 112
    .line 113
    :try_start_1
    invoke-static {v10}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 114
    .line 115
    .line 116
    move-result-object v10

    .line 117
    sget-object v11, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 118
    .line 119
    const/4 v12, 0x0

    .line 120
    const/4 v13, 0x0

    .line 121
    move-object v3, v8

    .line 122
    const/4 v8, 0x0

    .line 123
    move-object v5, v9

    .line 124
    const/4 v9, 0x0

    .line 125
    move-object v14, v11

    .line 126
    move-object v15, v11

    .line 127
    :try_start_2
    filled-new-array/range {v7 .. v15}, [Ljava/lang/Object;

    .line 128
    .line 129
    .line 130
    move-result-object v7

    .line 131
    invoke-virtual {v0, v6, v7}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 132
    .line 133
    .line 134
    goto :goto_1

    .line 135
    :catchall_0
    move-exception v0

    .line 136
    move-object v3, v8

    .line 137
    move-object v5, v9

    .line 138
    goto :goto_2

    .line 139
    :cond_5
    move-object v3, v8

    .line 140
    move-object v5, v9

    .line 141
    invoke-virtual {v2}, Landroid/app/Activity;->recreate()V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 142
    .line 143
    .line 144
    :goto_1
    :try_start_3
    new-instance v0, Lyz0;

    .line 145
    .line 146
    invoke-direct {v0, v3, v5, v4}, Lyz0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 147
    .line 148
    .line 149
    invoke-virtual {v1, v0}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 150
    .line 151
    .line 152
    goto :goto_3

    .line 153
    :catchall_1
    move-exception v0

    .line 154
    :goto_2
    new-instance v6, Lyz0;

    .line 155
    .line 156
    invoke-direct {v6, v3, v5, v4}, Lyz0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 157
    .line 158
    .line 159
    invoke-virtual {v1, v6}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 160
    .line 161
    .line 162
    throw v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 163
    :catchall_2
    :cond_6
    invoke-virtual {v2}, Landroid/app/Activity;->recreate()V

    .line 164
    .line 165
    .line 166
    :cond_7
    :goto_3
    return-void

    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
