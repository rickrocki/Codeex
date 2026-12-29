.class public final synthetic Li6;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/util/concurrent/ThreadFactory;


# instance fields
.field public final synthetic a:I

.field public final synthetic b:Lj6;


# direct methods
.method public synthetic constructor <init>(ILj6;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Li6;->a:I

    .line 5
    .line 6
    iput-object p2, p0, Li6;->b:Lj6;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final newThread(Ljava/lang/Runnable;)Ljava/lang/Thread;
    .locals 4

    .line 1
    const/4 v0, 0x0

    .line 2
    move v1, v0

    .line 3
    :goto_0
    iget v2, p0, Li6;->a:I

    .line 4
    .line 5
    const/16 v3, 0xa

    .line 6
    .line 7
    if-ge v1, v3, :cond_1

    .line 8
    .line 9
    sget-object v3, Ll6;->a:[I

    .line 10
    .line 11
    aget v3, v3, v1

    .line 12
    .line 13
    if-lt v2, v3, :cond_0

    .line 14
    .line 15
    add-int/lit8 v3, v1, 0x1

    .line 16
    .line 17
    goto :goto_1

    .line 18
    :cond_0
    add-int/lit8 v1, v1, 0x1

    .line 19
    .line 20
    goto :goto_0

    .line 21
    :cond_1
    :goto_1
    new-instance v1, Lk6;

    .line 22
    .line 23
    invoke-direct {v1, v2, p1, v0}, Lk6;-><init>(ILjava/lang/Object;B)V

    .line 24
    .line 25
    .line 26
    iget-object p0, p0, Li6;->b:Lj6;

    .line 27
    .line 28
    invoke-virtual {p0, v1}, Lj6;->newThread(Ljava/lang/Runnable;)Ljava/lang/Thread;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    invoke-virtual {p0, v3}, Ljava/lang/Thread;->setPriority(I)V

    .line 33
    .line 34
    .line 35
    return-object p0
.end method
