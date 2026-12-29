.class final synthetic Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$reconciler$1;
.super Lrz0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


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
        "Lsy0;"
    }
.end annotation


# direct methods
.method public constructor <init>(Ljava/lang/Object;)V
    .locals 7

    .line 1
    const-string v5, "onPreDraw()Z"

    .line 2
    .line 3
    const/4 v6, 0x0

    .line 4
    const/4 v1, 0x0

    .line 5
    const-class v3, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;

    .line 6
    .line 7
    const-string v4, "onPreDraw"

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
.method public final invoke()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lym;->receiver:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;

    .line 4
    .line 5
    invoke-static {p0}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->access$onPreDraw(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;)Z

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public bridge synthetic invoke()Ljava/lang/Object;
    .locals 0

    .line 14
    invoke-virtual {p0}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$reconciler$1;->invoke()Ljava/lang/Boolean;

    move-result-object p0

    return-object p0
.end method
