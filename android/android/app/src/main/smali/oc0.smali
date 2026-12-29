.class public final Loc0;
.super Ldk1;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Landroidx/fragment/app/g;

.field public final synthetic Y:Ljava/lang/Object;

.field public final synthetic Z:Landroid/view/ViewGroup;


# direct methods
.method public constructor <init>(Landroidx/fragment/app/g;Landroid/view/ViewGroup;Ljava/lang/Object;)V
    .locals 1

    const/4 v0, 0x0

    iput-byte v0, p0, Loc0;->W:B

    .line 15
    iput-object p1, p0, Loc0;->X:Landroidx/fragment/app/g;

    iput-object p2, p0, Loc0;->Z:Landroid/view/ViewGroup;

    iput-object p3, p0, Loc0;->Y:Ljava/lang/Object;

    invoke-direct {p0, v0}, Ldk1;-><init>(I)V

    return-void
.end method

.method public constructor <init>(Landroidx/fragment/app/g;Ljava/lang/Object;Landroid/view/ViewGroup;)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-byte v0, p0, Loc0;->W:B

    .line 3
    .line 4
    iput-object p1, p0, Loc0;->X:Landroidx/fragment/app/g;

    .line 5
    .line 6
    iput-object p2, p0, Loc0;->Y:Ljava/lang/Object;

    .line 7
    .line 8
    iput-object p3, p0, Loc0;->Z:Landroid/view/ViewGroup;

    .line 9
    .line 10
    const/4 p1, 0x0

    .line 11
    invoke-direct {p0, p1}, Ldk1;-><init>(I)V

    .line 12
    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 11

    .line 1
    iget-byte v0, p0, Loc0;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    iget-object v2, p0, Loc0;->Z:Landroid/view/ViewGroup;

    .line 6
    .line 7
    iget-object v3, p0, Loc0;->Y:Ljava/lang/Object;

    .line 8
    .line 9
    iget-object p0, p0, Loc0;->X:Landroidx/fragment/app/g;

    .line 10
    .line 11
    packed-switch v0, :pswitch_data_0

    .line 12
    .line 13
    .line 14
    iget-object v0, p0, Landroidx/fragment/app/g;->c:Ljava/util/ArrayList;

    .line 15
    .line 16
    iget-object v4, p0, Landroidx/fragment/app/g;->f:Lhx0;

    .line 17
    .line 18
    invoke-virtual {v0}, Ljava/util/ArrayList;->isEmpty()Z

    .line 19
    .line 20
    .line 21
    move-result v5

    .line 22
    const-string v6, "FragmentManager"

    .line 23
    .line 24
    const/4 v7, 0x2

    .line 25
    if-nez v5, :cond_2

    .line 26
    .line 27
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 28
    .line 29
    .line 30
    move-result v5

    .line 31
    const/4 v8, 0x0

    .line 32
    move v9, v8

    .line 33
    :cond_0
    if-ge v9, v5, :cond_2

    .line 34
    .line 35
    invoke-virtual {v0, v9}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object v10

    .line 39
    add-int/lit8 v9, v9, 0x1

    .line 40
    .line 41
    check-cast v10, Lqc0;

    .line 42
    .line 43
    iget-object v10, v10, Landroidx/fragment/app/f;->a:Landroidx/fragment/app/e0;

    .line 44
    .line 45
    iget-boolean v10, v10, Landroidx/fragment/app/e0;->g:Z

    .line 46
    .line 47
    if-nez v10, :cond_0

    .line 48
    .line 49
    invoke-static {v7}, Landroidx/fragment/app/x;->K(I)Z

    .line 50
    .line 51
    .line 52
    move-result v2

    .line 53
    if-eqz v2, :cond_1

    .line 54
    .line 55
    const-string v2, "Completing animating immediately"

    .line 56
    .line 57
    invoke-static {v6, v2}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 58
    .line 59
    .line 60
    :cond_1
    new-instance v2, Lax;

    .line 61
    .line 62
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 63
    .line 64
    .line 65
    invoke-virtual {v0, v8}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 66
    .line 67
    .line 68
    move-result-object v0

    .line 69
    check-cast v0, Lqc0;

    .line 70
    .line 71
    iget-object v0, v0, Landroidx/fragment/app/f;->a:Landroidx/fragment/app/e0;

    .line 72
    .line 73
    iget-object v0, v0, Landroidx/fragment/app/e0;->c:Landroidx/fragment/app/Fragment;

    .line 74
    .line 75
    new-instance v5, Lm6;

    .line 76
    .line 77
    const/16 v6, 0xe

    .line 78
    .line 79
    invoke-direct {v5, p0, v6}, Lm6;-><init>(Ljava/lang/Object;B)V

    .line 80
    .line 81
    .line 82
    invoke-virtual {v4, v0, v3, v2, v5}, Lhx0;->u(Landroidx/fragment/app/Fragment;Ljava/lang/Object;Lax;Ljava/lang/Runnable;)V

    .line 83
    .line 84
    .line 85
    invoke-virtual {v2}, Lax;->a()V

    .line 86
    .line 87
    .line 88
    goto :goto_0

    .line 89
    :cond_2
    invoke-static {v7}, Landroidx/fragment/app/x;->K(I)Z

    .line 90
    .line 91
    .line 92
    move-result v0

    .line 93
    if-eqz v0, :cond_3

    .line 94
    .line 95
    const-string v0, "Animating to start"

    .line 96
    .line 97
    invoke-static {v6, v0}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 98
    .line 99
    .line 100
    :cond_3
    iget-object v0, p0, Landroidx/fragment/app/g;->q:Ljava/lang/Object;

    .line 101
    .line 102
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 103
    .line 104
    .line 105
    new-instance v3, Lv5;

    .line 106
    .line 107
    const/16 v5, 0x11

    .line 108
    .line 109
    invoke-direct {v3, p0, v2, v5}, Lv5;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 110
    .line 111
    .line 112
    invoke-virtual {v4, v0, v3}, Lhx0;->d(Ljava/lang/Object;Lv5;)V

    .line 113
    .line 114
    .line 115
    :goto_0
    return-object v1

    .line 116
    :pswitch_0
    iget-object p0, p0, Landroidx/fragment/app/g;->f:Lhx0;

    .line 117
    .line 118
    invoke-virtual {p0, v2, v3}, Lhx0;->e(Landroid/view/ViewGroup;Ljava/lang/Object;)V

    .line 119
    .line 120
    .line 121
    return-object v1

    .line 122
    nop

    .line 123
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
