.class public abstract Lu;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final h:Ls;

.field public static final i:Ljava/lang/NullPointerException;

.field public static final j:Ljava/util/concurrent/atomic/AtomicLong;


# instance fields
.field public a:Ljava/lang/Object;

.field public b:Lld1;

.field public c:Lld1;

.field public d:Lea2;

.field public e:Lw60;

.field public f:Z

.field public g:Lrh0;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Ls;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lu;->h:Ls;

    .line 7
    .line 8
    new-instance v0, Ljava/lang/NullPointerException;

    .line 9
    .line 10
    const-string v1, "No image request was specified!"

    .line 11
    .line 12
    invoke-direct {v0, v1}, Ljava/lang/NullPointerException;-><init>(Ljava/lang/String;)V

    .line 13
    .line 14
    .line 15
    sput-object v0, Lu;->i:Ljava/lang/NullPointerException;

    .line 16
    .line 17
    new-instance v0, Ljava/util/concurrent/atomic/AtomicLong;

    .line 18
    .line 19
    invoke-direct {v0}, Ljava/util/concurrent/atomic/AtomicLong;-><init>()V

    .line 20
    .line 21
    .line 22
    sput-object v0, Lu;->j:Ljava/util/concurrent/atomic/AtomicLong;

    .line 23
    .line 24
    return-void
.end method


# virtual methods
.method public final a()V
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-object v0, p0, Lu;->a:Ljava/lang/Object;

    .line 3
    .line 4
    iput-object v0, p0, Lu;->b:Lld1;

    .line 5
    .line 6
    iput-object v0, p0, Lu;->c:Lld1;

    .line 7
    .line 8
    iput-object v0, p0, Lu;->e:Lw60;

    .line 9
    .line 10
    const/4 v1, 0x0

    .line 11
    iput-boolean v1, p0, Lu;->f:Z

    .line 12
    .line 13
    iput-object v0, p0, Lu;->g:Lrh0;

    .line 14
    .line 15
    return-void
.end method

.method public final b(Lrh0;Ljava/lang/String;)Ljr2;
    .locals 13

    .line 1
    iget-object v0, p0, Lu;->d:Lea2;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-object v0

    .line 6
    :cond_0
    iget-object v5, p0, Lu;->b:Lld1;

    .line 7
    .line 8
    const/4 v7, 0x1

    .line 9
    if-eqz v5, :cond_1

    .line 10
    .line 11
    iget-object v6, p0, Lu;->a:Ljava/lang/Object;

    .line 12
    .line 13
    new-instance v1, Lt;

    .line 14
    .line 15
    move-object v2, p0

    .line 16
    move-object v3, p1

    .line 17
    move-object v4, p2

    .line 18
    invoke-direct/range {v1 .. v7}, Lt;-><init>(Lu;Lrh0;Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Object;I)V

    .line 19
    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_1
    move-object v2, p0

    .line 23
    move-object v3, p1

    .line 24
    move-object v4, p2

    .line 25
    const/4 v1, 0x0

    .line 26
    :goto_0
    const/4 p0, 0x0

    .line 27
    if-eqz v1, :cond_2

    .line 28
    .line 29
    iget-object p1, v2, Lu;->c:Lld1;

    .line 30
    .line 31
    if-eqz p1, :cond_2

    .line 32
    .line 33
    new-instance p1, Ljava/util/ArrayList;

    .line 34
    .line 35
    const/4 p2, 0x2

    .line 36
    invoke-direct {p1, p2}, Ljava/util/ArrayList;-><init>(I)V

    .line 37
    .line 38
    .line 39
    invoke-virtual {p1, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 40
    .line 41
    .line 42
    iget-object v10, v2, Lu;->c:Lld1;

    .line 43
    .line 44
    iget-object v11, v2, Lu;->a:Ljava/lang/Object;

    .line 45
    .line 46
    new-instance v6, Lt;

    .line 47
    .line 48
    move-object v8, v3

    .line 49
    move-object v9, v4

    .line 50
    move v12, v7

    .line 51
    move-object v7, v2

    .line 52
    invoke-direct/range {v6 .. v12}, Lt;-><init>(Lu;Lrh0;Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Object;I)V

    .line 53
    .line 54
    .line 55
    invoke-virtual {p1, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 56
    .line 57
    .line 58
    new-instance v1, Lne1;

    .line 59
    .line 60
    invoke-direct {v1, p1, p0}, Lne1;-><init>(Ljava/util/ArrayList;Z)V

    .line 61
    .line 62
    .line 63
    :cond_2
    if-nez v1, :cond_3

    .line 64
    .line 65
    new-instance p1, Lq90;

    .line 66
    .line 67
    invoke-direct {p1, p0}, Lq90;-><init>(B)V

    .line 68
    .line 69
    .line 70
    return-object p1

    .line 71
    :cond_3
    return-object v1
.end method
