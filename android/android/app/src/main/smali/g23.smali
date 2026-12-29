.class public final Lg23;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Le70;


# instance fields
.field public final W:Lg23;

.field public final X:Lma0;


# direct methods
.method public constructor <init>(Lg23;Lma0;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lg23;->W:Lg23;

    .line 5
    .line 6
    iput-object p2, p0, Lg23;->X:Lma0;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final bridge E(Lg70;)Lg70;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lqy3;->e(Le70;Lg70;)Lg70;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public final bridge J(Lf70;)Le70;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lqy3;->a(Le70;Lf70;)Le70;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public final M(Ljava/lang/Object;Lkotlin/jvm/functions/Function2;)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-interface {p2, p1, p0}, Lkotlin/jvm/functions/Function2;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public final a(Lma0;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lg23;->X:Lma0;

    .line 2
    .line 3
    if-eq v0, p1, :cond_1

    .line 4
    .line 5
    iget-object p0, p0, Lg23;->W:Lg23;

    .line 6
    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    invoke-virtual {p0, p1}, Lg23;->a(Lma0;)V

    .line 10
    .line 11
    .line 12
    :cond_0
    return-void

    .line 13
    :cond_1
    const-string p0, "Calling updateData inside updateData on the same DataStore instance is not supported\nsince updates made in the parent updateData call will not be visible to the nested\nupdateData call. See https://issuetracker.google.com/issues/241760537 for details."

    .line 14
    .line 15
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public final getKey()Lf70;
    .locals 0

    .line 1
    sget-object p0, Lhw1;->i0:Lhw1;

    .line 2
    .line 3
    return-object p0
.end method

.method public final bridge x(Lf70;)Lg70;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lqy3;->d(Le70;Lf70;)Lg70;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method
