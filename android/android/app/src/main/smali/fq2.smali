.class public final synthetic Lfq2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljk2;


# instance fields
.field public final synthetic a:Lgq2;

.field public final synthetic b:Ljava/lang/String;

.field public final synthetic c:Ljava/lang/String;

.field public final synthetic d:Lm33;

.field public final synthetic e:Lqf;

.field public final synthetic f:Lqf;


# direct methods
.method public synthetic constructor <init>(Lgq2;Ljava/lang/String;Ljava/lang/String;Lm33;Lqf;Lqf;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lfq2;->a:Lgq2;

    .line 5
    .line 6
    iput-object p2, p0, Lfq2;->b:Ljava/lang/String;

    .line 7
    .line 8
    iput-object p3, p0, Lfq2;->c:Ljava/lang/String;

    .line 9
    .line 10
    iput-object p4, p0, Lfq2;->d:Lm33;

    .line 11
    .line 12
    iput-object p5, p0, Lfq2;->e:Lqf;

    .line 13
    .line 14
    iput-object p6, p0, Lfq2;->f:Lqf;

    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public final a(Llk2;)V
    .locals 6

    .line 1
    iget-object v0, p0, Lfq2;->a:Lgq2;

    .line 2
    .line 3
    invoke-virtual {v0}, Lk23;->e()Lgt;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    if-eqz p1, :cond_0

    .line 8
    .line 9
    const-string p1, "StreamSharing"

    .line 10
    .line 11
    const-string v1, "SessionConfig onError: error = SESSION_ERROR_SURFACE_NEEDS_RESET"

    .line 12
    .line 13
    invoke-static {p1, v1}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    iget-object v1, p0, Lfq2;->b:Ljava/lang/String;

    .line 17
    .line 18
    iget-object v2, p0, Lfq2;->c:Ljava/lang/String;

    .line 19
    .line 20
    iget-object v3, p0, Lfq2;->d:Lm33;

    .line 21
    .line 22
    iget-object v4, p0, Lfq2;->e:Lqf;

    .line 23
    .line 24
    iget-object v5, p0, Lfq2;->f:Lqf;

    .line 25
    .line 26
    invoke-virtual/range {v0 .. v5}, Lgq2;->N(Ljava/lang/String;Ljava/lang/String;Lm33;Lqf;Lqf;)V

    .line 27
    .line 28
    .line 29
    invoke-virtual {v0}, Lk23;->s()V

    .line 30
    .line 31
    .line 32
    iget-object p0, v0, Lgq2;->w:Lf83;

    .line 33
    .line 34
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 35
    .line 36
    .line 37
    invoke-static {}, Lny3;->a()V

    .line 38
    .line 39
    .line 40
    iget-object p1, p0, Lf83;->W:Ljava/util/HashSet;

    .line 41
    .line 42
    invoke-virtual {p1}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 43
    .line 44
    .line 45
    move-result-object p1

    .line 46
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 47
    .line 48
    .line 49
    move-result v0

    .line 50
    if-eqz v0, :cond_0

    .line 51
    .line 52
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 53
    .line 54
    .line 55
    move-result-object v0

    .line 56
    check-cast v0, Lk23;

    .line 57
    .line 58
    invoke-virtual {p0, v0}, Lf83;->d(Lk23;)V

    .line 59
    .line 60
    .line 61
    goto :goto_0

    .line 62
    :cond_0
    return-void
.end method
