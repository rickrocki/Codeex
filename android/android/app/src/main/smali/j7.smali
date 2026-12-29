.class public final Lj7;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lez1;


# instance fields
.field public final synthetic a:Lcom/facebook/react/ReactActivity;


# direct methods
.method public constructor <init>(Lcom/facebook/react/ReactActivity;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lj7;->a:Lcom/facebook/react/ReactActivity;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final a(Lh40;)V
    .locals 1

    .line 1
    iget-object p0, p0, Lj7;->a:Lcom/facebook/react/ReactActivity;

    .line 2
    .line 3
    invoke-virtual {p0}, Lk7;->getDelegate()Lw7;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    invoke-virtual {p1}, Lw7;->a()V

    .line 8
    .line 9
    .line 10
    invoke-virtual {p0}, Lh40;->getSavedStateRegistry()Luh2;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    const-string v0, "androidx:appcompat"

    .line 15
    .line 16
    invoke-virtual {p0, v0}, Luh2;->a(Ljava/lang/String;)Landroid/os/Bundle;

    .line 17
    .line 18
    .line 19
    invoke-virtual {p1}, Lw7;->d()V

    .line 20
    .line 21
    .line 22
    return-void
.end method
