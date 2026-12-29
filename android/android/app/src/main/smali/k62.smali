.class public final Lk62;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Ll01;

.field public final b:Lxb0;

.field public final c:La93;

.field public final d:Lhh0;

.field public final e:Z

.field public final f:Lpe;

.field public final g:Landroid/content/ContentResolver;

.field public final h:Landroid/content/res/Resources;

.field public final i:Landroid/content/res/AssetManager;

.field public final j:Ltl0;

.field public final k:Lrf0;

.field public final l:Ltl0;

.field public final m:Ljq1;

.field public final n:Ljb0;

.field public final o:Ly22;

.field public final p:La93;

.field public final q:Lvc1;


# direct methods
.method public constructor <init>(Landroid/content/Context;Ll01;Lxb0;La93;Lhh0;ZLpe;Ltl0;Ljq1;Ltl0;Lrf0;Ljb0;Ly22;La93;Lvc1;)V
    .locals 1

    .line 1
    move-object/from16 v0, p15

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    invoke-virtual {p11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    invoke-virtual {p12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 25
    .line 26
    .line 27
    iput-object p2, p0, Lk62;->a:Ll01;

    .line 28
    .line 29
    iput-object p3, p0, Lk62;->b:Lxb0;

    .line 30
    .line 31
    iput-object p4, p0, Lk62;->c:La93;

    .line 32
    .line 33
    iput-object p5, p0, Lk62;->d:Lhh0;

    .line 34
    .line 35
    iput-boolean p6, p0, Lk62;->e:Z

    .line 36
    .line 37
    iput-object p7, p0, Lk62;->f:Lpe;

    .line 38
    .line 39
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 40
    .line 41
    .line 42
    move-result-object p2

    .line 43
    invoke-virtual {p2}, Landroid/content/Context;->getContentResolver()Landroid/content/ContentResolver;

    .line 44
    .line 45
    .line 46
    move-result-object p2

    .line 47
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 48
    .line 49
    .line 50
    iput-object p2, p0, Lk62;->g:Landroid/content/ContentResolver;

    .line 51
    .line 52
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 53
    .line 54
    .line 55
    move-result-object p2

    .line 56
    invoke-virtual {p2}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 57
    .line 58
    .line 59
    move-result-object p2

    .line 60
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 61
    .line 62
    .line 63
    iput-object p2, p0, Lk62;->h:Landroid/content/res/Resources;

    .line 64
    .line 65
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 66
    .line 67
    .line 68
    move-result-object p1

    .line 69
    invoke-virtual {p1}, Landroid/content/Context;->getAssets()Landroid/content/res/AssetManager;

    .line 70
    .line 71
    .line 72
    move-result-object p1

    .line 73
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 74
    .line 75
    .line 76
    iput-object p1, p0, Lk62;->i:Landroid/content/res/AssetManager;

    .line 77
    .line 78
    iput-object p8, p0, Lk62;->j:Ltl0;

    .line 79
    .line 80
    iput-object p9, p0, Lk62;->m:Ljq1;

    .line 81
    .line 82
    iput-object p10, p0, Lk62;->l:Ltl0;

    .line 83
    .line 84
    iput-object p11, p0, Lk62;->k:Lrf0;

    .line 85
    .line 86
    iput-object p12, p0, Lk62;->n:Ljb0;

    .line 87
    .line 88
    iput-object p13, p0, Lk62;->o:Ly22;

    .line 89
    .line 90
    new-instance p1, Ljb0;

    .line 91
    .line 92
    invoke-direct {p1}, Ljb0;-><init>()V

    .line 93
    .line 94
    .line 95
    new-instance p1, Ljb0;

    .line 96
    .line 97
    invoke-direct {p1}, Ljb0;-><init>()V

    .line 98
    .line 99
    .line 100
    iget-object p1, v0, Lvc1;->t:Lmm;

    .line 101
    .line 102
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 103
    .line 104
    .line 105
    iput-object p14, p0, Lk62;->p:La93;

    .line 106
    .line 107
    iput-object v0, p0, Lk62;->q:Lvc1;

    .line 108
    .line 109
    return-void
.end method


# virtual methods
.method public final a(Lh62;ZLpt1;)Lae2;
    .locals 6

    .line 1
    new-instance v0, Lae2;

    .line 2
    .line 3
    iget-object v1, p0, Lk62;->f:Lpe;

    .line 4
    .line 5
    iget-object v1, v1, Lpe;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v1, Ljava/util/concurrent/ExecutorService;

    .line 8
    .line 9
    iget-object v2, p0, Lk62;->j:Ltl0;

    .line 10
    .line 11
    move-object v3, p1

    .line 12
    move v4, p2

    .line 13
    move-object v5, p3

    .line 14
    invoke-direct/range {v0 .. v5}, Lae2;-><init>(Ljava/util/concurrent/ExecutorService;Ltl0;Lh62;ZLpt1;)V

    .line 15
    .line 16
    .line 17
    return-object v0
.end method
