.class public final Lae2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lh62;


# instance fields
.field public final a:Ljava/util/concurrent/ExecutorService;

.field public final b:Ltl0;

.field public final c:Lh62;

.field public final d:Z

.field public final e:Lpt1;


# direct methods
.method public constructor <init>(Ljava/util/concurrent/ExecutorService;Ltl0;Lh62;ZLpt1;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lae2;->a:Ljava/util/concurrent/ExecutorService;

    .line 5
    .line 6
    iput-object p2, p0, Lae2;->b:Ltl0;

    .line 7
    .line 8
    iput-object p3, p0, Lae2;->c:Lh62;

    .line 9
    .line 10
    iput-object p5, p0, Lae2;->e:Lpt1;

    .line 11
    .line 12
    iput-boolean p4, p0, Lae2;->d:Z

    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final a(Ly50;Li62;)V
    .locals 6

    .line 1
    new-instance v0, Lzd2;

    .line 2
    .line 3
    iget-boolean v4, p0, Lae2;->d:Z

    .line 4
    .line 5
    iget-object v5, p0, Lae2;->e:Lpt1;

    .line 6
    .line 7
    move-object v1, p0

    .line 8
    move-object v2, p1

    .line 9
    move-object v3, p2

    .line 10
    invoke-direct/range {v0 .. v5}, Lzd2;-><init>(Lae2;Ly50;Li62;ZLpt1;)V

    .line 11
    .line 12
    .line 13
    iget-object p0, v1, Lae2;->c:Lh62;

    .line 14
    .line 15
    invoke-interface {p0, v0, v3}, Lh62;->a(Ly50;Li62;)V

    .line 16
    .line 17
    .line 18
    return-void
.end method
