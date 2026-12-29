.class public final synthetic Lcom/margelo/nitro/core/a;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/margelo/nitro/core/Promise$OnResolvedCallback;


# instance fields
.field public final synthetic a:Lkotlin/jvm/functions/Function1;


# direct methods
.method public synthetic constructor <init>(Lkotlin/jvm/functions/Function1;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/margelo/nitro/core/a;->a:Lkotlin/jvm/functions/Function1;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final onResolved(Ljava/lang/Object;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/core/a;->a:Lkotlin/jvm/functions/Function1;

    .line 2
    .line 3
    invoke-static {p0, p1}, Lcom/margelo/nitro/core/Promise;->a(Lkotlin/jvm/functions/Function1;Ljava/lang/Object;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method
