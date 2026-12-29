.class public final Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Remove;
.super Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Remove"
.end annotation


# instance fields
.field private final key:Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;


# direct methods
.method public constructor <init>(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    invoke-direct {p0, v0}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 6
    .line 7
    .line 8
    iput-object p1, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Remove;->key:Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public getKey()Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Remove;->key:Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;

    .line 2
    .line 3
    return-object p0
.end method
