.class public final Lpe2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public a:Lgd2;

.field public b:Lc72;

.field public c:I

.field public d:Ljava/lang/String;

.field public e:Lb31;

.field public f:Lg31;

.field public g:Lte2;

.field public h:Lqe2;

.field public i:Lqe2;

.field public j:Lqe2;

.field public k:J

.field public l:J

.field public m:Lp4;


# direct methods
.method public constructor <init>()V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, -0x1

    .line 5
    iput v0, p0, Lpe2;->c:I

    .line 6
    .line 7
    new-instance v0, Lg31;

    .line 8
    .line 9
    const/4 v1, 0x0

    .line 10
    invoke-direct {v0, v1}, Lg31;-><init>(B)V

    .line 11
    .line 12
    .line 13
    iput-object v0, p0, Lpe2;->f:Lg31;

    .line 14
    .line 15
    return-void
.end method

.method public static b(Ljava/lang/String;Lqe2;)V
    .locals 1

    .line 1
    if-eqz p1, :cond_3

    .line 2
    .line 3
    iget-object v0, p1, Lqe2;->d0:Lte2;

    .line 4
    .line 5
    if-nez v0, :cond_2

    .line 6
    .line 7
    iget-object v0, p1, Lqe2;->e0:Lqe2;

    .line 8
    .line 9
    if-nez v0, :cond_1

    .line 10
    .line 11
    iget-object v0, p1, Lqe2;->f0:Lqe2;

    .line 12
    .line 13
    if-nez v0, :cond_0

    .line 14
    .line 15
    iget-object p1, p1, Lqe2;->g0:Lqe2;

    .line 16
    .line 17
    if-eqz p1, :cond_3

    .line 18
    .line 19
    const-string p1, ".priorResponse != null"

    .line 20
    .line 21
    invoke-virtual {p0, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    invoke-static {p0}, Lkk;->e(Ljava/lang/Object;)V

    .line 26
    .line 27
    .line 28
    return-void

    .line 29
    :cond_0
    const-string p1, ".cacheResponse != null"

    .line 30
    .line 31
    invoke-virtual {p0, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    invoke-static {p0}, Lkk;->e(Ljava/lang/Object;)V

    .line 36
    .line 37
    .line 38
    return-void

    .line 39
    :cond_1
    const-string p1, ".networkResponse != null"

    .line 40
    .line 41
    invoke-virtual {p0, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    invoke-static {p0}, Lkk;->e(Ljava/lang/Object;)V

    .line 46
    .line 47
    .line 48
    return-void

    .line 49
    :cond_2
    const-string p1, ".body != null"

    .line 50
    .line 51
    invoke-virtual {p0, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    invoke-static {p0}, Lkk;->e(Ljava/lang/Object;)V

    .line 56
    .line 57
    .line 58
    :cond_3
    return-void
.end method


# virtual methods
.method public final a()Lqe2;
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget v4, v0, Lpe2;->c:I

    .line 4
    .line 5
    if-ltz v4, :cond_0

    .line 6
    .line 7
    const/4 v1, 0x1

    .line 8
    goto :goto_0

    .line 9
    :cond_0
    const/4 v1, 0x0

    .line 10
    :goto_0
    const/4 v2, 0x0

    .line 11
    if-eqz v1, :cond_4

    .line 12
    .line 13
    iget-object v1, v0, Lpe2;->a:Lgd2;

    .line 14
    .line 15
    if-eqz v1, :cond_3

    .line 16
    .line 17
    move-object v3, v2

    .line 18
    iget-object v2, v0, Lpe2;->b:Lc72;

    .line 19
    .line 20
    move-object v5, v3

    .line 21
    if-eqz v2, :cond_2

    .line 22
    .line 23
    iget-object v3, v0, Lpe2;->d:Ljava/lang/String;

    .line 24
    .line 25
    if-eqz v3, :cond_1

    .line 26
    .line 27
    iget-object v5, v0, Lpe2;->e:Lb31;

    .line 28
    .line 29
    iget-object v6, v0, Lpe2;->f:Lg31;

    .line 30
    .line 31
    invoke-virtual {v6}, Lg31;->e()Lh31;

    .line 32
    .line 33
    .line 34
    move-result-object v6

    .line 35
    iget-object v7, v0, Lpe2;->g:Lte2;

    .line 36
    .line 37
    iget-object v8, v0, Lpe2;->h:Lqe2;

    .line 38
    .line 39
    iget-object v9, v0, Lpe2;->i:Lqe2;

    .line 40
    .line 41
    iget-object v10, v0, Lpe2;->j:Lqe2;

    .line 42
    .line 43
    iget-wide v11, v0, Lpe2;->k:J

    .line 44
    .line 45
    iget-wide v13, v0, Lpe2;->l:J

    .line 46
    .line 47
    iget-object v15, v0, Lpe2;->m:Lp4;

    .line 48
    .line 49
    new-instance v0, Lqe2;

    .line 50
    .line 51
    invoke-direct/range {v0 .. v15}, Lqe2;-><init>(Lgd2;Lc72;Ljava/lang/String;ILb31;Lh31;Lte2;Lqe2;Lqe2;Lqe2;JJLp4;)V

    .line 52
    .line 53
    .line 54
    return-object v0

    .line 55
    :cond_1
    const-string v0, "message == null"

    .line 56
    .line 57
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 58
    .line 59
    .line 60
    return-object v5

    .line 61
    :cond_2
    const-string v0, "protocol == null"

    .line 62
    .line 63
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 64
    .line 65
    .line 66
    return-object v5

    .line 67
    :cond_3
    move-object v5, v2

    .line 68
    const-string v0, "request == null"

    .line 69
    .line 70
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 71
    .line 72
    .line 73
    return-object v5

    .line 74
    :cond_4
    move-object v5, v2

    .line 75
    const-string v1, "code < 0: "

    .line 76
    .line 77
    iget v0, v0, Lpe2;->c:I

    .line 78
    .line 79
    invoke-static {v0, v1}, Lp42;->b(ILjava/lang/String;)V

    .line 80
    .line 81
    .line 82
    return-object v5
.end method
