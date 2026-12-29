.class final synthetic Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$commands$1;
.super Lrz0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;-><init>(Lcom/facebook/react/fabric/FabricUIManager;Ljava/lang/ref/WeakReference;Lsy0;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1018
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lrz0;",
        "Lkotlin/jvm/functions/Function1;"
    }
.end annotation


# direct methods
.method public constructor <init>(Ljava/lang/Object;)V
    .locals 7

    .line 1
    const-string v5, "executeCommand(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command;)V"

    .line 2
    .line 3
    const/4 v6, 0x0

    .line 4
    const/4 v1, 0x1

    .line 5
    const-class v3, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;

    .line 6
    .line 7
    const-string v4, "executeCommand"

    .line 8
    .line 9
    move-object v0, p0

    .line 10
    move-object v2, p1

    .line 11
    invoke-direct/range {v0 .. v6}, Lqz0;-><init>(ILjava/lang/Object;Ljava/lang/Class;Ljava/lang/String;Ljava/lang/String;I)V

    .line 12
    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public bridge synthetic invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 12
    check-cast p1, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command;

    invoke-virtual {p0, p1}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$commands$1;->invoke(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command;)V

    sget-object p0, Ln13;->a:Ln13;

    return-object p0
.end method

.method public final invoke(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lym;->receiver:Ljava/lang/Object;

    .line 5
    .line 6
    check-cast p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;

    .line 7
    .line 8
    invoke-static {p0, p1}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->access$executeCommand(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method
