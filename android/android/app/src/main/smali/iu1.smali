.class public final Liu1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lyw;
.implements Lw83;


# instance fields
.field public final W:Lzw;

.field public final synthetic X:Lju1;


# direct methods
.method public constructor <init>(Lju1;Lzw;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Liu1;->X:Lju1;

    .line 5
    .line 6
    iput-object p2, p0, Liu1;->W:Lzw;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final a(Lfj2;I)V
    .locals 0

    .line 1
    iget-object p0, p0, Liu1;->W:Lzw;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lzw;->a(Lfj2;I)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final b(Ljava/lang/Object;Lkotlin/jvm/functions/Function3;)Lou0;
    .locals 1

    .line 1
    check-cast p1, Ln13;

    .line 2
    .line 3
    new-instance p2, Ldl;

    .line 4
    .line 5
    iget-object v0, p0, Liu1;->X:Lju1;

    .line 6
    .line 7
    invoke-direct {p2, v0, p0}, Ldl;-><init>(Lju1;Liu1;)V

    .line 8
    .line 9
    .line 10
    iget-object p0, p0, Liu1;->W:Lzw;

    .line 11
    .line 12
    invoke-virtual {p0, p1, p2}, Lzw;->E(Ljava/lang/Object;Lkotlin/jvm/functions/Function3;)Lou0;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    if-eqz p0, :cond_0

    .line 17
    .line 18
    sget-object p1, Lju1;->i:Ljava/util/concurrent/atomic/AtomicReferenceFieldUpdater;

    .line 19
    .line 20
    const/4 p2, 0x0

    .line 21
    invoke-virtual {p1, v0, p2}, Ljava/util/concurrent/atomic/AtomicReferenceFieldUpdater;->set(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 22
    .line 23
    .line 24
    :cond_0
    return-object p0
.end method

.method public final c(Ljava/lang/Object;Lkotlin/jvm/functions/Function3;)V
    .locals 2

    .line 1
    sget-object p1, Lju1;->i:Ljava/util/concurrent/atomic/AtomicReferenceFieldUpdater;

    .line 2
    .line 3
    const/4 p2, 0x0

    .line 4
    iget-object v0, p0, Liu1;->X:Lju1;

    .line 5
    .line 6
    invoke-virtual {p1, v0, p2}, Ljava/util/concurrent/atomic/AtomicReferenceFieldUpdater;->set(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 7
    .line 8
    .line 9
    new-instance p1, Lj;

    .line 10
    .line 11
    invoke-direct {p1, v0, p0}, Lj;-><init>(Lju1;Liu1;)V

    .line 12
    .line 13
    .line 14
    iget-object p0, p0, Liu1;->W:Lzw;

    .line 15
    .line 16
    iget p2, p0, Leg0;->Y:I

    .line 17
    .line 18
    new-instance v0, Ldl;

    .line 19
    .line 20
    const/4 v1, 0x1

    .line 21
    invoke-direct {v0, p1, v1}, Ldl;-><init>(Ljava/lang/Object;B)V

    .line 22
    .line 23
    .line 24
    sget-object p1, Ln13;->a:Ln13;

    .line 25
    .line 26
    invoke-virtual {p0, p1, p2, v0}, Lzw;->B(Ljava/lang/Object;ILkotlin/jvm/functions/Function3;)V

    .line 27
    .line 28
    .line 29
    return-void
.end method

.method public final getContext()Lg70;
    .locals 0

    .line 1
    iget-object p0, p0, Liu1;->W:Lzw;

    .line 2
    .line 3
    iget-object p0, p0, Lzw;->a0:Lg70;

    .line 4
    .line 5
    return-object p0
.end method

.method public final i(Ljava/lang/Object;)V
    .locals 0

    .line 1
    iget-object p0, p0, Liu1;->W:Lzw;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lzw;->i(Ljava/lang/Object;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final resumeWith(Ljava/lang/Object;)V
    .locals 0

    .line 1
    iget-object p0, p0, Liu1;->W:Lzw;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lzw;->resumeWith(Ljava/lang/Object;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method
