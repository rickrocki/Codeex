.class final synthetic Lcom/swmansion/enriched/markdown/slots/SlotPlacements$Companion$from$1;
.super Lrz0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/enriched/markdown/slots/SlotPlacements$Companion;->from$default(Lcom/swmansion/enriched/markdown/slots/SlotPlacements$Companion;Lcom/facebook/react/bridge/ReadableMap;Lkotlin/jvm/functions/Function1;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/slots/SlotPlacements;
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
    const-string v5, "toPixelFromDIP(F)F"

    .line 2
    .line 3
    const/4 v6, 0x0

    .line 4
    const/4 v1, 0x1

    .line 5
    const-class v3, Lcom/facebook/react/uimanager/PixelUtil;

    .line 6
    .line 7
    const-string v4, "toPixelFromDIP"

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
.method public final invoke(F)Ljava/lang/Float;
    .locals 0

    .line 1
    iget-object p0, p0, Lym;->receiver:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/react/uimanager/PixelUtil;

    .line 4
    .line 5
    invoke-static {p1}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(F)F

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    invoke-static {p0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public bridge synthetic invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 14
    check-cast p1, Ljava/lang/Number;

    invoke-virtual {p1}, Ljava/lang/Number;->floatValue()F

    move-result p1

    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/slots/SlotPlacements$Companion$from$1;->invoke(F)Ljava/lang/Float;

    move-result-object p0

    return-object p0
.end method
